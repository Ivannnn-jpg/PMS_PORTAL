const db = require('../configs/db');

// Member creates a new request (only one active request allowed)
const createRequest = async (userId) => {
  const [rows] = await db.query(
    `INSERT INTO digital_id_requests (user_id, status) VALUES (?, 'pending')`,
    [userId]
  );
  return rows.insertId;
};

// Get latest request for a member
const getMyRequest = async (userId) => {
  const [rows] = await db.query(
    `SELECT dr.*,
            mp.first_name, mp.last_name, mp.middle_name,
            mp.license_number, mp.specialty, mp.photo_url, mp.phone_number, mp.address,
            u.email
     FROM digital_id_requests dr
     JOIN users u         ON u.id = dr.user_id
     JOIN member_profile mp ON mp.user_id = dr.user_id
     WHERE dr.user_id = ?
     ORDER BY dr.requested_at DESC
     LIMIT 1`,
    [userId]
  );
  return rows[0] || null;
};

// Admin: get all requests with member info, paginated & filtered
const getAllRequests = async ({ status, search, page = 1, limit = 20 } = {}) => {
  const pageNum  = parseInt(page,  10) || 1;
  const limitNum = parseInt(limit, 10) || 20;
  const offset   = (pageNum - 1) * limitNum;
  const params   = [];
  let where = 'WHERE 1=1';

  if (status && status !== 'all') {
    where += ' AND dr.status = ?';
    params.push(status);
  }
  if (search) {
    where += ' AND (mp.first_name LIKE ? OR mp.last_name LIKE ? OR u.email LIKE ? OR mp.license_number LIKE ?)';
    const q = `%${search}%`;
    params.push(q, q, q, q);
  }

  const [rows] = await db.query(
    `SELECT dr.*,
            mp.first_name, mp.last_name, mp.middle_name,
            mp.license_number, mp.specialty, mp.photo_url, mp.phone_number,
            mp.status AS member_status,
            u.email,
            CONCAT(mp.first_name, ' ', mp.last_name) AS full_name
     FROM digital_id_requests dr
     JOIN users u           ON u.id  = dr.user_id
     JOIN member_profile mp ON mp.user_id = dr.user_id
     ${where}
     ORDER BY dr.requested_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limitNum, offset]
  );

  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total
     FROM digital_id_requests dr
     JOIN users u           ON u.id  = dr.user_id
     JOIN member_profile mp ON mp.user_id = dr.user_id
     ${where}`,
    params
  );

  // Always return global status counts (ignores current filter)
  const [statusCounts] = await db.query(
    `SELECT dr.status, COUNT(*) AS cnt
     FROM digital_id_requests dr
     JOIN users u           ON u.id  = dr.user_id
     JOIN member_profile mp ON mp.user_id = dr.user_id
     GROUP BY dr.status`
  );
  const counts = { pending: 0, approved: 0, rejected: 0 };
  for (const row of statusCounts) counts[row.status] = Number(row.cnt);

  return { rows, total, counts };
};

// Admin: get single request by id
const getRequestById = async (id) => {
  const [rows] = await db.query(
    `SELECT dr.*,
            mp.first_name, mp.last_name, mp.middle_name,
            mp.license_number, mp.specialty, mp.photo_url, mp.phone_number, mp.address,
            mp.created_at AS member_since,
            u.email
     FROM digital_id_requests dr
     JOIN users u           ON u.id  = dr.user_id
     JOIN member_profile mp ON mp.user_id = dr.user_id
     WHERE dr.id = ?`,
    [id]
  );
  return rows[0] || null;
};

// Admin: approve a request
const approveRequest = async (id, reviewedBy, idNumber, validFrom, validUntil) => {
  await db.query(
    `UPDATE digital_id_requests
     SET status='approved', id_number=?, valid_from=?, valid_until=?,
         reviewed_at=NOW(), reviewed_by=?, reject_reason=NULL
     WHERE id=?`,
    [idNumber, validFrom, validUntil, reviewedBy, id]
  );
};

// Admin: reject a request
const rejectRequest = async (id, reviewedBy, reason) => {
  await db.query(
    `UPDATE digital_id_requests
     SET status='rejected', reject_reason=?, reviewed_at=NOW(), reviewed_by=?
     WHERE id=?`,
    [reason, reviewedBy, id]
  );
};

// Check if member has an existing pending/approved request
const getActiveRequest = async (userId) => {
  const [rows] = await db.query(
    `SELECT * FROM digital_id_requests
     WHERE user_id = ? AND status IN ('pending','approved')
     ORDER BY requested_at DESC LIMIT 1`,
    [userId]
  );
  return rows[0] || null;
};

module.exports = {
  createRequest,
  getMyRequest,
  getAllRequests,
  getRequestById,
  approveRequest,
  rejectRequest,
  getActiveRequest,
};
