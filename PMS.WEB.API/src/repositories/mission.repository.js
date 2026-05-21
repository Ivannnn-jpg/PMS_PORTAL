const db = require('../configs/db');

// ── Missions ────────────────────────────────────────────────────
const findAll = async ({ status = 'all', type = 'all' } = {}) => {
  let where = 'deleted_at IS NULL';
  const params = [];
  if (status && status !== 'all') { where += ' AND status = ?'; params.push(status); }
  if (type && type !== 'all')     { where += ' AND type = ?';   params.push(type); }

  const [rows] = await db.query(
    `SELECT m.*,
            (SELECT COUNT(*) FROM mission_enrollments me WHERE me.mission_id = m.id) AS enrolled_count
     FROM medical_missions m
     WHERE ${where}
     ORDER BY m.mission_date DESC`,
    params
  );
  return rows.map(r => ({ ...r, services: r.services ? JSON.parse(r.services) : [] }));
};

const findById = async (id) => {
  const [rows] = await db.query(
    `SELECT m.*,
            (SELECT COUNT(*) FROM mission_enrollments me WHERE me.mission_id = m.id) AS enrolled_count
     FROM medical_missions m WHERE m.id = ? AND m.deleted_at IS NULL`,
    [id]
  );
  const row = rows[0];
  if (!row) return null;
  return { ...row, services: row.services ? JSON.parse(row.services) : [] };
};

const create = async (data, createdBy) => {
  const { title, description, full_description, type, status, mission_date, location, organizer, services, volunteers_target } = data;
  const [result] = await db.query(
    `INSERT INTO medical_missions
       (title, description, full_description, type, status, mission_date, location, organizer, services, volunteers_target, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, description || null, full_description || null, type || 'medical_mission',
     status || 'upcoming', mission_date, location || null, organizer || null,
     JSON.stringify(services || []), volunteers_target || 0, createdBy]
  );
  return result.insertId;
};

const update = async (id, data) => {
  const { title, description, full_description, type, status, mission_date, location, organizer, services, volunteers_target, patients_served } = data;
  const [result] = await db.query(
    `UPDATE medical_missions
     SET title=?, description=?, full_description=?, type=?, status=?,
         mission_date=?, location=?, organizer=?, services=?, volunteers_target=?, patients_served=?
     WHERE id=? AND deleted_at IS NULL`,
    [title, description || null, full_description || null, type, status,
     mission_date, location || null, organizer || null, JSON.stringify(services || []),
     volunteers_target || 0, patients_served || 0, id]
  );
  return result.affectedRows > 0;
};

const softDelete = async (id) => {
  const [result] = await db.query(
    'UPDATE medical_missions SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL', [id]
  );
  return result.affectedRows > 0;
};

// ── Enrollments ─────────────────────────────────────────────────
const checkEnrolled = async (userId, missionId) => {
  const [rows] = await db.query(
    'SELECT id FROM mission_enrollments WHERE user_id = ? AND mission_id = ?', [userId, missionId]
  );
  return rows.length > 0;
};

const enroll = async (userId, missionId) => {
  const [result] = await db.query(
    'INSERT IGNORE INTO mission_enrollments (user_id, mission_id) VALUES (?, ?)', [userId, missionId]
  );
  return result.affectedRows > 0;
};

const unenroll = async (userId, missionId) => {
  const [result] = await db.query(
    'DELETE FROM mission_enrollments WHERE user_id = ? AND mission_id = ?', [userId, missionId]
  );
  return result.affectedRows > 0;
};

const findMyEnrollments = async (userId) => {
  const [rows] = await db.query(
    `SELECT m.*,
            (SELECT COUNT(*) FROM mission_enrollments me WHERE me.mission_id = m.id) AS enrolled_count,
            1 AS is_enrolled
     FROM medical_missions m
     JOIN mission_enrollments e ON e.mission_id = m.id
     WHERE e.user_id = ? AND m.deleted_at IS NULL
     ORDER BY m.mission_date DESC`,
    [userId]
  );
  return rows.map(r => ({ ...r, services: r.services ? JSON.parse(r.services) : [] }));
};

const getMissionVolunteers = async (missionId) => {
  const [rows] = await db.query(
    `SELECT u.id, mp.first_name, mp.last_name, mp.specialty, u.email, e.enrolled_at
     FROM mission_enrollments e
     JOIN users u ON e.user_id = u.id
     LEFT JOIN member_profile mp ON e.user_id = mp.user_id
     WHERE e.mission_id = ?
     ORDER BY mp.last_name ASC`,
    [missionId]
  );
  return rows;
};

module.exports = {
  findAll, findById, create, update, softDelete,
  checkEnrolled, enroll, unenroll, findMyEnrollments, getMissionVolunteers,
};
