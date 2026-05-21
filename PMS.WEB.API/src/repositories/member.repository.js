const db = require('../configs/db');

// ── Own profile ───────────────────────────────────────────────────
const findProfileByUserId = async (userId) => {
  const [rows] = await db.query(
    `SELECT mp.*, u.email
     FROM member_profile mp
     JOIN users u ON mp.user_id = u.id
     WHERE mp.user_id = ?`,
    [userId]
  );
  return rows[0] || null;
};

// ── Admin: list all (active users, soft-delete aware) ─────────────
const findAllProfiles = async ({ search = '', status = '', page = 1, limit = 50 } = {}) => {
  const offset = (page - 1) * limit;
  let where = 'u.deleted_at IS NULL';
  const params = [];

  if (status && status !== 'all') { where += ' AND mp.status = ?'; params.push(status); }
  if (search) {
    where += ' AND (mp.first_name LIKE ? OR mp.last_name LIKE ? OR mp.license_number LIKE ? OR u.email LIKE ?)';
    const like = `%${search}%`;
    params.push(like, like, like, like);
  }

  const [rows] = await db.query(
    `SELECT mp.*, u.email, u.id AS user_id, r.name AS role
     FROM   member_profile mp
     JOIN   users u  ON mp.user_id  = u.id
     JOIN   roles r  ON u.role_id   = r.id
     WHERE  ${where}
     ORDER  BY mp.created_at DESC
     LIMIT  ? OFFSET ?`,
    [...params, limit, offset]
  );

  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total
     FROM   member_profile mp
     JOIN   users u ON mp.user_id = u.id
     WHERE  ${where}`,
    params
  );

  return { data: rows, total, page, limit };
};

const findProfileById = async (id) => {
  const [rows] = await db.query(
    `SELECT mp.*, u.email, u.id AS user_id,
            mp.cpd_points_earned, mp.cpd_required,
            (SELECT COUNT(*) FROM event_registrations er
               WHERE er.user_id = mp.user_id AND er.check_out_time IS NOT NULL) AS events_attended,
            (SELECT COUNT(*) FROM mission_enrollments me
               WHERE me.user_id = mp.user_id)                                  AS missions_joined,
            (SELECT COUNT(*) FROM certificates c
               WHERE c.user_id = mp.user_id AND c.status = 'active')           AS certificates_issued
     FROM   member_profile mp
     JOIN   users u ON mp.user_id = u.id
     WHERE  mp.user_id = ?`,
    [id]
  );
  return rows[0] || null;
};

const findUserById = async (userId) => {
  const [rows] = await db.query(
    `SELECT mp.*, u.email, u.id AS user_id, r.name AS role,
            mp.cpd_points_earned, mp.cpd_required
     FROM   users u
     LEFT JOIN member_profile mp ON u.id = mp.user_id
     JOIN   roles r ON u.role_id = r.id
     WHERE  u.id = ? AND u.deleted_at IS NULL`,
    [userId]
  );
  return rows[0] || null;
};

const updateProfile = async (userId, data) => {
  const { first_name, middle_name, last_name, address, phone_number, license_number, specialty } = data;
  const [result] = await db.query(
    `UPDATE member_profile
     SET first_name = ?, middle_name = ?, last_name = ?, address = ?,
         phone_number = ?, license_number = ?, specialty = ?
     WHERE user_id = ?`,
    [first_name, middle_name, last_name, address, phone_number, license_number, specialty, userId]
  );
  return result.affectedRows > 0;
};

const saveQrToken = async (userId, qrToken) => {
  const [result] = await db.query(
    `UPDATE member_profile 
     SET qr_token = ?, qr_generated_at = NOW() 
     WHERE user_id = ?`,
    [qrToken, userId]
  );
  return result.affectedRows > 0;
};

const getQrToken = async (userId) => {
  const [rows] = await db.query(
    `SELECT qr_token, qr_generated_at FROM member_profile WHERE user_id = ?`,
    [userId]
  );
  return rows[0] || null;
};

// ── Admin: create user + profile ──────────────────────────────────
const createUser = async (email, password_hash) => {
  const [result] = await db.query(
    'INSERT INTO users (email, password_hash, role_id) VALUES (?, ?, 2)',
    [email, password_hash]
  );
  return result.insertId;
};

const createProfile = async (userId, data) => {
  const { first_name, middle_name, last_name, address, phone_number, license_number, specialty } = data;
  await db.query(
    `INSERT INTO member_profile
       (user_id, first_name, middle_name, last_name, address, phone_number, license_number, specialty)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [userId, first_name, middle_name || null, last_name, address || null, phone_number || null, license_number || null, specialty || null]
  );
};

const findByEmail = async (email) => {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ? AND deleted_at IS NULL', [email]);
  return rows[0] || null;
};

const adminUpdateProfile = async (userId, data) => {
  const { first_name, middle_name, last_name, address, phone_number, license_number, specialty, status,
          cpd_points_earned, cpd_required } = data;
  const [result] = await db.query(
    `UPDATE member_profile
     SET first_name = ?, middle_name = ?, last_name = ?, address = ?, phone_number = ?,
         license_number = ?, specialty = ?, status = ?,
         cpd_points_earned = ?, cpd_required = ?
     WHERE user_id = ?`,
    [first_name, middle_name || null, last_name, address || null, phone_number || null,
     license_number || null, specialty || null, status || 'active',
     cpd_points_earned ?? 0, cpd_required ?? 45, userId]
  );
  return result.affectedRows > 0;
};

const updatePhotoUrl = async (userId, photoUrl) => {
  const [result] = await db.query(
    'UPDATE member_profile SET photo_url = ? WHERE user_id = ?',
    [photoUrl ?? null, userId]
  );
  return result.affectedRows > 0;
};

// ── Soft-delete: marks deleted_at, preserves audit history ────────
const softDeleteUser = async (userId) => {
  const [result] = await db.query(
    'UPDATE users SET deleted_at = NOW(), is_active = 0 WHERE id = ? AND deleted_at IS NULL',
    [userId]
  );
  return result.affectedRows > 0;
};

module.exports = {
  findProfileByUserId, findAllProfiles, findProfileById, findUserById,
  updateProfile, updatePhotoUrl, createUser, createProfile, findByEmail,
  adminUpdateProfile, softDeleteUser, saveQrToken, getQrToken
};
