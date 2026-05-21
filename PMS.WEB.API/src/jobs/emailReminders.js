/**
 * PMS Email Reminder Jobs — powered by node-cron.
 *
 * Schedules:
 *   • 08:00 daily  → seminar reminders  (3 days before event_date)
 *   • 08:00 daily  → membership renewal  (unpaid members; Oct–Dec only for auto-schedule)
 *   • 08:00 daily  → CPD compliance      (members below threshold; Oct–Dec only for auto-schedule)
 *
 * All three jobs can also be triggered manually (any month) via
 *   POST /api/notifications/email/trigger-reminders  (admin only)
 */

'use strict';

const cron   = require('node-cron');
const db     = require('../configs/db');
const {
  sendSeminarReminder,
  sendMembershipExpiryReminder,
  sendCpdComplianceReminder,
} = require('../utils/mailer');

// ─────────────────────────────────────────────────────────────────────────────
// Helper
// ─────────────────────────────────────────────────────────────────────────────

const CPD_REQUIRED = 15;   // threshold used in cpd_records compliance check

function log(tag, msg) {
  console.log(`[${new Date().toISOString()}] [${tag}]`, msg);
}

// ─────────────────────────────────────────────────────────────────────────────
// 1 · Seminar / Event Reminders
//     Sends an email to every registered member whose event is exactly 3 days away.
// ─────────────────────────────────────────────────────────────────────────────

async function sendSeminarReminders() {
  log('SeminarReminder', 'Running…');
  try {
    // Events where event_date is exactly 3 calendar days from today
    const [events] = await db.query(`
      SELECT e.id, e.title, e.event_date, e.time AS event_time, e.location
      FROM   events e
      WHERE  e.deleted_at IS NULL
        AND  DATE(e.event_date) = DATE(NOW() + INTERVAL 3 DAY)
        AND  e.status IN ('upcoming', 'ongoing')
    `);

    if (!events.length) {
      log('SeminarReminder', 'No events in 3 days — nothing to send.');
      return { sent: 0 };
    }

    let sent = 0;
    for (const ev of events) {
      // All registered members for this event (with email + name)
      const [registrants] = await db.query(`
        SELECT u.email,
               TRIM(CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,''))) AS full_name
        FROM   event_registrations er
        JOIN   users          u  ON u.id  = er.user_id
        LEFT   JOIN member_profile mp ON mp.user_id = u.id
        WHERE  er.event_id = ?
          AND  u.deleted_at IS NULL
      `, [ev.id]);

      for (const r of registrants) {
        try {
          await sendSeminarReminder(
            r.email,
            r.full_name || r.email,
            ev.title,
            ev.event_date,
            ev.event_time,
            ev.location,
          );
          sent++;
        } catch (mailErr) {
          log('SeminarReminder', `Failed for ${r.email}: ${mailErr.message}`);
        }
      }
    }

    log('SeminarReminder', `Done — ${sent} email(s) sent for ${events.length} event(s).`);
    return { sent, events: events.length };
  } catch (err) {
    log('SeminarReminder', `ERROR: ${err.message}`);
    throw err;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 2 · Membership Renewal Reminders
//     Sends a reminder to every active member who has NOT paid dues for the
//     current year.  The cron schedule only fires Oct–Dec; the manual trigger
//     can run any month.
// ─────────────────────────────────────────────────────────────────────────────

async function sendMembershipReminders() {
  log('MembershipReminder', 'Running…');
  try {
    const year = new Date().getFullYear();

    // Members without a "verified" dues payment for this year
    const [members] = await db.query(`
      SELECT u.id, u.email,
             TRIM(CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,''))) AS full_name
      FROM   users u
      LEFT   JOIN member_profile mp ON mp.user_id = u.id
      WHERE  u.deleted_at IS NULL
        AND  u.role_id = (SELECT id FROM roles WHERE name = 'member' LIMIT 1)
        AND  u.id NOT IN (
               SELECT dp.user_id
               FROM   dues_payments dp
               WHERE  dp.year = ? AND dp.status = 'verified'
             )
    `, [year]);

    if (!members.length) {
      log('MembershipReminder', 'All members are paid — nothing to send.');
      return { sent: 0 };
    }

    let sent = 0;
    for (const m of members) {
      try {
        await sendMembershipExpiryReminder(m.email, m.full_name || m.email, year);
        sent++;
      } catch (mailErr) {
        log('MembershipReminder', `Failed for ${m.email}: ${mailErr.message}`);
      }
    }

    log('MembershipReminder', `Done — ${sent} email(s) sent.`);
    return { sent };
  } catch (err) {
    log('MembershipReminder', `ERROR: ${err.message}`);
    throw err;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 3 · CPD Compliance Reminders
//     Sends a warning to every member whose total CPD units for the current year
//     are below the required threshold.
// ─────────────────────────────────────────────────────────────────────────────

async function sendCpdReminders() {
  log('CpdReminder', 'Running…');
  try {
    const year = new Date().getFullYear();

    // Members whose cpd_records total is below threshold (or missing entirely)
    const [members] = await db.query(`
      SELECT u.id, u.email,
             TRIM(CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,''))) AS full_name,
             COALESCE(cr.total_units, 0) AS total_units
      FROM   users u
      LEFT   JOIN member_profile  mp ON mp.user_id = u.id
      LEFT   JOIN cpd_records     cr ON cr.user_id = u.id
      WHERE  u.deleted_at IS NULL
        AND  u.role_id = (SELECT id FROM roles WHERE name = 'member' LIMIT 1)
        AND  COALESCE(cr.total_units, 0) < ?
    `, [CPD_REQUIRED]);

    if (!members.length) {
      log('CpdReminder', 'All members meet CPD threshold — nothing to send.');
      return { sent: 0 };
    }

    let sent = 0;
    for (const m of members) {
      try {
        await sendCpdComplianceReminder(
          m.email,
          m.full_name || m.email,
          m.total_units,
          CPD_REQUIRED,
          year,
        );
        sent++;
      } catch (mailErr) {
        log('CpdReminder', `Failed for ${m.email}: ${mailErr.message}`);
      }
    }

    log('CpdReminder', `Done — ${sent} email(s) sent.`);
    return { sent };
  } catch (err) {
    log('CpdReminder', `ERROR: ${err.message}`);
    throw err;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Cron schedule — 08:00 every day
// Membership & CPD reminders only fire Oct–Dec automatically.
// ─────────────────────────────────────────────────────────────────────────────

function startEmailJobs() {
  // Daily at 08:00 server time
  cron.schedule('0 8 * * *', async () => {
    log('Cron', '08:00 daily job triggered.');

    // Seminar reminders run every day
    try { await sendSeminarReminders(); } catch (_) {}

    // Membership & CPD only in Q4 (October–December)
    const month = new Date().getMonth() + 1; // 1-based
    if (month >= 10) {
      try { await sendMembershipReminders(); } catch (_) {}
      try { await sendCpdReminders();        } catch (_) {}
    } else {
      log('Cron', `Month=${month} — skipping membership/CPD reminders (Oct–Dec only).`);
    }
  });

  log('Cron', 'Email reminder jobs scheduled (daily @ 08:00).');
}

// ─────────────────────────────────────────────────────────────────────────────
// Exports (also used by the manual-trigger API route)
// ─────────────────────────────────────────────────────────────────────────────

module.exports = {
  startEmailJobs,
  sendSeminarReminders,
  sendMembershipReminders,
  sendCpdReminders,
};
