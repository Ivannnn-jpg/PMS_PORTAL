const db = require('../configs/db');

const log = async (userId, action) => {
  await db.query(
    'INSERT INTO audit_logs (user_id, action) VALUES (?, ?)',
    [userId, action]
  );
};

const findAllLogs = async () => {
  const [rows] = await db.query(`
    SELECT al.*, u.email
    FROM audit_logs al
    LEFT JOIN users u ON al.user_id = u.id
    ORDER BY al.timestamp DESC
  `);
  return rows;
};

module.exports = { log, findAllLogs };