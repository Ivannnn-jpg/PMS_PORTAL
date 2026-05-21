const express = require('express');
const router  = express.Router();
const db      = require('../configs/db');
const authenticate    = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const sse             = require('../utils/sse');
const {
  sendSeminarReminders,
  sendMembershipReminders,
  sendCpdReminders,
} = require('../jobs/emailReminders');

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatTime(date, now) {
  const diff = Math.floor((now - date.getTime()) / 1000);
  if (diff <    60) return `${diff}s ago`;
  if (diff <  3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

/**
 * Fetch the latest 15 notifications for a user and merge in their read-state.
 * Returns an array of AppNotification-shaped objects.
 */
async function fetchNotifications(userId, isAdmin) {
  const memberFilter = isAdmin ? '' :
    `AND (al.action LIKE 'Submitted%' OR al.action LIKE 'Cast%'
          OR al.action LIKE 'Registered%' OR al.action LIKE 'Attended%'
          OR al.action LIKE 'Uploaded%' OR al.action LIKE 'Checked%'
          OR al.action LIKE 'Voted%' OR al.action LIKE 'Issued%')`;

  const [rows] = await db.query(
    `(SELECT al.id,
             CONCAT('activity-', al.id) AS notif_id,
             al.action                  AS title,
             NULL                       AS message,
             'activity'                 AS type,
             al.timestamp               AS created_at
      FROM   audit_logs al
      WHERE  al.user_id = ? ${memberFilter}
      ORDER  BY al.timestamp DESC LIMIT 10)
     UNION ALL
     (SELECT a.id + 100000,
             CONCAT('announcement-', a.id),
             a.title, a.body AS message,
             'announcement', a.created_at
      FROM   announcements a
      WHERE  a.status = 'active'
      ORDER  BY a.created_at DESC LIMIT 5)
     ORDER BY created_at DESC LIMIT 15`,
    [userId]
  );

  if (!rows.length) return [];

  // Fetch read-states for these specific notif_ids in one query
  const notifIds = rows.map(r => r.notif_id);
  const [readRows] = await db.query(
    `SELECT notif_id FROM notification_reads
     WHERE  user_id = ? AND notif_id IN (${notifIds.map(() => '?').join(',')})`,
    [userId, ...notifIds]
  );
  const readSet = new Set(readRows.map(r => r.notif_id));

  const now = Date.now();
  return rows.map(r => ({
    id:      r.id,
    notifId: r.notif_id,
    title:   r.title,
    message: r.message || null,
    type:    r.type,
    is_read: readSet.has(r.notif_id),
    time:    formatTime(new Date(r.created_at), now),
  }));
}

// ── GET /api/notifications — one-shot REST fetch ──────────────────────────────
router.get('/', authenticate, async (req, res) => {
  try {
    const data = await fetchNotifications(req.user.id, req.user.role === 'admin');
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/notifications/stream — SSE real-time feed ───────────────────────
router.get('/stream', authenticate, (req, res) => {
  res.set({
    'Content-Type':  'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection':    'keep-alive',
    'X-Accel-Buffering': 'no', // disable nginx buffering if behind proxy
  });
  res.flushHeaders();

  const userId  = req.user.id;
  const isAdmin = req.user.role === 'admin';

  // Send current notifications immediately on connect
  fetchNotifications(userId, isAdmin)
    .then(data => {
      res.write(`data: ${JSON.stringify({ type: 'init', notifications: data })}\n\n`);
    })
    .catch(() => {});

  // Register this connection
  sse.addClient(userId, res);

  // Keep-alive ping every 25 seconds (proxy/browser timeout prevention)
  const keepAlive = setInterval(() => {
    try { res.write(': ping\n\n'); } catch (_) {}
  }, 25_000);

  // Cleanup on disconnect
  req.on('close', () => {
    clearInterval(keepAlive);
    sse.removeClient(userId, res);
  });
});

// ── PATCH /api/notifications/read-all — mark all as read ─────────────────────
router.patch('/read-all', authenticate, async (req, res) => {
  try {
    const userId  = req.user.id;
    const isAdmin = req.user.role === 'admin';
    const notifs  = await fetchNotifications(userId, isAdmin);
    const unread  = notifs.filter(n => !n.is_read);

    if (unread.length) {
      const values = unread.map(n => [userId, n.notifId]);
      await db.query(
        `INSERT IGNORE INTO notification_reads (user_id, notif_id) VALUES ?`,
        [values]
      );
    }

    // Push updated state to this user's SSE connection(s)
    const updated = notifs.map(n => ({ ...n, is_read: true }));
    sse.pushToUser(userId, { type: 'update', notifications: updated });

    res.json({ success: true, marked: unread.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PATCH /api/notifications/:notifId/read — mark one as read ────────────────
router.patch('/:notifId/read', authenticate, async (req, res) => {
  try {
    const userId  = req.user.id;
    const notifId = req.params.notifId;
    await db.query(
      `INSERT IGNORE INTO notification_reads (user_id, notif_id) VALUES (?, ?)`,
      [userId, notifId]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Exported helper — call from other routes to push live updates ─────────────
/**
 * Push a fresh notification list to a specific user over SSE.
 * Import and call this whenever something happens that should notify the user.
 *
 * @example
 *   const { notifyUser } = require('../routes/notification.routes');
 *   await notifyUser(userId, isAdmin);
 */
async function notifyUser(userId, isAdmin = false) {
  try {
    const data = await fetchNotifications(userId, isAdmin);
    sse.pushToUser(userId, { type: 'update', notifications: data });
  } catch (_) {}
}

/**
 * Broadcast a fresh announcements push to ALL connected users.
 * Call this after creating/updating an announcement.
 */
async function notifyAll() {
  // Collect unique connected userIds
  const { connectionCount } = require('../utils/sse');
  if (connectionCount() === 0) return;
  sse.broadcast({ type: 'reload' }); // clients will re-fetch
}

module.exports = router;
module.exports.notifyUser = notifyUser;
module.exports.notifyAll  = notifyAll;
