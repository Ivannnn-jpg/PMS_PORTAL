const db = require('../configs/db');

/** Run a query and return the rows, or [] / 0 on any error (table may not exist yet) */
async function safeQuery(sql, params = []) {
  try {
    const [rows] = await db.query(sql, params);
    return rows;
  } catch (_) {
    return [];
  }
}

async function safeScalar(sql, key, fallback = 0) {
  try {
    const [[row]] = await db.query(sql);
    return row?.[key] ?? fallback;
  } catch (_) {
    return fallback;
  }
}

exports.getStats = async () => {
  const totalMembers  = await safeScalar(
    `SELECT COUNT(*) AS totalMembers
     FROM   member_profile mp JOIN users u ON mp.user_id = u.id
     WHERE  u.deleted_at IS NULL`, 'totalMembers');

  const activeMembers = await safeScalar(
    `SELECT COUNT(*) AS activeMembers
     FROM   member_profile mp JOIN users u ON mp.user_id = u.id
     WHERE  u.deleted_at IS NULL AND mp.status = 'active'`, 'activeMembers');

  const pendingCpd = await safeScalar(
    `SELECT COUNT(*) AS pendingCpd
     FROM   cpd_submissions
     WHERE  status = 'pending' AND deleted_at IS NULL`, 'pendingCpd');

  const activeEvents = await safeScalar(
    `SELECT COUNT(*) AS activeEvents
     FROM   events
     WHERE  status IN ('upcoming','ongoing') AND deleted_at IS NULL`, 'activeEvents');

  const totalIncome = await safeScalar(
    `SELECT COALESCE(SUM(amount),0) AS totalIncome
     FROM   accounting_transactions
     WHERE  type='income' AND deleted_at IS NULL`, 'totalIncome');

  return { totalMembers, activeMembers, pendingCpd, activeEvents, totalIncome };
};

exports.getMembershipGrowth = async () => {
  const rows = await safeQuery(`
    SELECT DATE_FORMAT(u.created_at, '%b %Y') AS month,
           COUNT(*) AS count
    FROM   users u
    WHERE  u.role_id = 2 AND u.deleted_at IS NULL
           AND u.created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
    GROUP  BY DATE_FORMAT(u.created_at, '%Y-%m')
    ORDER  BY MIN(u.created_at)`);
  return rows.length ? rows : [
    { month: 'Jan 2025', count: 0 }, { month: 'Feb 2025', count: 0 },
    { month: 'Mar 2025', count: 0 }, { month: 'Apr 2025', count: 0 },
    { month: 'May 2025', count: 0 }, { month: 'Jun 2025', count: 0 },
  ];
};

exports.getRevenueByMonth = async () => {
  const rows = await safeQuery(`
    SELECT DATE_FORMAT(tx_date, '%b %Y') AS month,
           SUM(amount) AS revenue
    FROM   accounting_transactions
    WHERE  type = 'income' AND deleted_at IS NULL
           AND tx_date >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
    GROUP  BY DATE_FORMAT(tx_date, '%Y-%m')
    ORDER  BY MIN(tx_date)`);
  return rows.length ? rows : [
    { month: 'Jan 2025', revenue: 0 }, { month: 'Feb 2025', revenue: 0 },
    { month: 'Mar 2025', revenue: 0 }, { month: 'Apr 2025', revenue: 0 },
    { month: 'May 2025', revenue: 0 }, { month: 'Jun 2025', revenue: 0 },
  ];
};

exports.getRecentMembers = async (limit = 5) => {
  return await safeQuery(`
    SELECT CONCAT(mp.first_name, ' ', mp.last_name) AS full_name,
           CONCAT('PMS-', LPAD(mp.user_id, 4, '0'))  AS membership_id,
           u.email, mp.status, u.created_at
    FROM   member_profile mp
    JOIN   users u ON mp.user_id = u.id
    WHERE  u.deleted_at IS NULL
    ORDER  BY u.created_at DESC
    LIMIT  ?`, [limit]);
};

exports.getRecentActivity = async (limit = 10) => {
  const rows = await safeQuery(`
    SELECT al.action, al.timestamp, u.email
    FROM   audit_logs al
    LEFT   JOIN users u ON al.user_id = u.id
    ORDER  BY al.timestamp DESC
    LIMIT  ?`, [limit]);
  return rows;
};
