const db = require('../configs/db');
const { runTransaction } = require('../utils/db.transaction');
const { SUBMISSION_STATUS } = require('../constants/cpd.constants');

// ==================== Activities ====================
const createActivity = async (data) => {
  const { title, description, cpd_units, start_date, end_date, location, created_by } = data;
  const [result] = await db.query(
    `INSERT INTO cpd_activities (title, description, cpd_units, start_date, end_date, location, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [title, description, cpd_units, start_date, end_date, location, created_by]
  );
  return result.insertId;
};

const findAllActivities = async () => {
  const [rows] = await db.query('SELECT * FROM cpd_activities ORDER BY start_date DESC');
  return rows;
};

const findActivityById = async (id) => {
  const [rows] = await db.query('SELECT * FROM cpd_activities WHERE id = ?', [id]);
  return rows[0] || null;
};

const updateActivity = async (id, data) => {
  const { title, description, cpd_units, start_date, end_date, location } = data;
  const [result] = await db.query(
    `UPDATE cpd_activities
     SET title = ?, description = ?, cpd_units = ?, start_date = ?, end_date = ?, location = ?
     WHERE id = ?`,
    [title, description, cpd_units, start_date, end_date, location, id]
  );
  return result.affectedRows > 0;
};

const deleteActivity = async (id) => {
  const [result] = await db.query('DELETE FROM cpd_activities WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// ==================== Participation ====================
const registerParticipation = async (data) => {
  const { user_id, cpd_activity_id, attendance_status, date_attended, submission_id = null } = data;
  const [result] = await db.query(
    `INSERT INTO cpd_participation (user_id, cpd_activity_id, attendance_status, date_attended, submission_id)
     VALUES (?, ?, ?, ?, ?)`,
    [user_id, cpd_activity_id, attendance_status || 'present', date_attended || new Date(), submission_id]
  );
  return result.insertId;
};

const findParticipationByUser = async (userId) => {
  const [rows] = await db.query(`
    SELECT cp.*, ca.title, ca.cpd_units, ca.start_date, ca.location
    FROM cpd_participation cp
    JOIN cpd_activities ca ON cp.cpd_activity_id = ca.id
    WHERE cp.user_id = ? AND cp.attendance_status = 'present'
    ORDER BY cp.date_attended DESC
  `, [userId]);
  return rows;
};

const findParticipationByActivity = async (activityId) => {
  const [rows] = await db.query(`
    SELECT cp.*, mp.first_name, mp.last_name, u.email
    FROM cpd_participation cp
    JOIN users u ON cp.user_id = u.id
    LEFT JOIN member_profile mp ON cp.user_id = mp.user_id
    WHERE cp.cpd_activity_id = ?
    ORDER BY mp.last_name ASC
  `, [activityId]);
  return rows;
};

const checkAlreadyRegistered = async (userId, activityId) => {
  const [rows] = await db.query(
    'SELECT id FROM cpd_participation WHERE user_id = ? AND cpd_activity_id = ?',
    [userId, activityId]
  );
  return rows.length > 0;
};

// ==================== CPD Records ====================
const findRecordByUser = async (userId) => {
  const [rows] = await db.query('SELECT * FROM cpd_records WHERE user_id = ?', [userId]);
  return rows[0] || null;
};

const recalculateUserRecord = async (userId) => {
  const [units] = await db.query(`
    SELECT COALESCE(SUM(ca.cpd_units), 0) AS total
    FROM cpd_participation cp
    JOIN cpd_activities ca ON cp.cpd_activity_id = ca.id
    WHERE cp.user_id = ? AND cp.attendance_status = 'present'
  `, [userId]);

  const total = units[0].total;
  const currentYear = new Date().getFullYear();
  const [req] = await db.query(
    'SELECT required_units FROM cpd_requirements WHERE year = ?',
    [currentYear]
  );
  const required = req[0]?.required_units ?? 0;
  const status = total >= required ? 'compliant' : 'non-compliant';

  await db.query(
    `INSERT INTO cpd_records (user_id, total_units, compliance_status)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       total_units = VALUES(total_units),
       compliance_status = VALUES(compliance_status)`,
    [userId, total, status]
  );

  return { total_units: total, compliance_status: status };
};

// ==================== Requirements ====================
const findAllRequirements = async () => {
  const [rows] = await db.query('SELECT * FROM cpd_requirements ORDER BY year DESC');
  return rows;
};

const upsertRequirement = async (year, required_units) => {
  await db.query(
    `INSERT INTO cpd_requirements (year, required_units)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE required_units = VALUES(required_units)`,
    [year, required_units]
  );
};

// ==================== Submissions ====================
const createSubmission = async (userId, data) => {
  const { title, provider, category, activity_date, units, supporting_doc } = data;
  const [result] = await db.query(
    `INSERT INTO cpd_submissions (user_id, title, provider, category, activity_date, units, supporting_doc)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [userId, title, provider || null, category || null, activity_date || null, units || 1, supporting_doc || null]
  );
  return result.insertId;
};

const findSubmissionsByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT * FROM cpd_submissions WHERE user_id = ? AND deleted_at IS NULL ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
};

const findAllSubmissions = async ({ status = 'all', search = '', page = 1, limit = 20 } = {}) => {
  const offset = (page - 1) * limit;
  let where = 'cs.deleted_at IS NULL';
  const params = [];
  if (status && status !== 'all') {
    where += ' AND cs.status = ?';
    params.push(status);
  }
  if (search) {
    where += ' AND (mp.first_name LIKE ? OR mp.last_name LIKE ? OR cs.title LIKE ?)';
    const like = `%${search}%`;
    params.push(like, like, like);
  }
  const [rows] = await db.query(
    `SELECT cs.*,
            CONCAT(mp.first_name,' ',mp.last_name) AS full_name,
            mp.specialty, u.email,
            CONCAT('PMS-',LPAD(cs.user_id,4,'0')) AS membership_id
     FROM cpd_submissions cs
     JOIN users u ON cs.user_id = u.id
     LEFT JOIN member_profile mp ON cs.user_id = mp.user_id
     WHERE ${where}
     ORDER BY FIELD(cs.status,'pending','rejected','approved'), cs.created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total
     FROM cpd_submissions cs
     JOIN users u ON cs.user_id = u.id
     LEFT JOIN member_profile mp ON cs.user_id = mp.user_id
     WHERE ${where}`,
    params
  );
  return { data: rows, total, page, limit };
};

const findSubmissionById = async (id) => {
  const [rows] = await db.query(
    `SELECT cs.*,
            CONCAT(mp.first_name,' ',mp.last_name) AS full_name,
            mp.specialty, u.email,
            CONCAT('PMS-',LPAD(cs.user_id,4,'0')) AS membership_id
     FROM cpd_submissions cs
     JOIN users u ON cs.user_id = u.id
     LEFT JOIN member_profile mp ON cs.user_id = mp.user_id
     WHERE cs.id = ? AND cs.deleted_at IS NULL`,
    [id]
  );
  return rows[0] || null;
};

// Helper: create activity from approved submission (with created_by = NULL)
const createActivityFromSubmission = async (submission) => {
  const { title, provider, category, units, activity_date } = submission;
  const activityTitle = `[External] ${title} (${provider || 'Other'})`;
  const description = `Approved CPD request – ${category || 'Uncategorized'}. Provider: ${provider || 'N/A'}`;
  const [result] = await db.query(
    `INSERT INTO cpd_activities
     (title, description, cpd_units, start_date, end_date, location, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [activityTitle, description, units, activity_date || new Date(), activity_date || new Date(), 'External Credit', null]
  );
  return result.insertId;
};

const reviewSubmission = async (id, status, reviewedBy, notes = null) => {
  return runTransaction(async (connection) => {
    // 1. Update submission
    const [updateResult] = await connection.query(
      `UPDATE cpd_submissions
       SET status = ?, reviewed_by = ?, reviewed_at = NOW(), notes = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [status, reviewedBy, notes, id]
    );
    if (updateResult.affectedRows === 0) return false;

    if (status === SUBMISSION_STATUS.APPROVED) {
      // 2. Get submission details
      const [subRows] = await connection.query(`SELECT * FROM cpd_submissions WHERE id = ?`, [id]);
      const submission = subRows[0];
      if (!submission) throw new Error('Submission not found after update');

      // 3. Create activity (for audit trail)
      const activityId = await createActivityFromSubmission(submission);

      // 4. Insert participation (for audit trail)
      await connection.query(
        `INSERT INTO cpd_participation (user_id, cpd_activity_id, attendance_status, date_attended, submission_id)
         VALUES (?, ?, 'present', ?, ?)`,
        [submission.user_id, activityId, submission.activity_date || new Date(), id]
      );

      // 5. ✅ Add units to cpd_records (aggregated table)
      const [req] = await connection.query(
        `SELECT required_units FROM cpd_requirements WHERE year = YEAR(CURDATE()) LIMIT 1`
      );
      const required = req[0]?.required_units ?? 45;

      await connection.query(
        `INSERT INTO cpd_records (user_id, total_units, compliance_status, last_updated)
         VALUES (?, ?, IF(? >= ?, 'compliant', 'non-compliant'), NOW())
         ON DUPLICATE KEY UPDATE 
           total_units = total_units + ?,
           compliance_status = IF(total_units + ? >= ?, 'compliant', 'non-compliant'),
           last_updated = NOW()`,
        [
          submission.user_id,
          submission.units,
          submission.units, required,
          submission.units,
          submission.units, required
        ]
      );

      // 6. ✅ Update member_profile.cpd_points_earned (for admin panel)
      await connection.query(
        `UPDATE member_profile 
         SET cpd_points_earned = cpd_points_earned + ?
         WHERE user_id = ?`,
        [submission.units, submission.user_id]
      );
    }
    return true;
  });
};

const getMemberCpdHistory = async (userId) => {
  const [participations] = await db.query(
    `SELECT cp.id, ca.title, ca.cpd_units AS units, cp.date_attended AS activity_date,
            'participation' AS source, 'approved' AS request_status,
            NULL AS provider, NULL AS category, ca.location
     FROM cpd_participation cp
     JOIN cpd_activities ca ON cp.cpd_activity_id = ca.id
     WHERE cp.user_id = ? AND cp.attendance_status = 'present'`,
    [userId]
  );

  const [submissions] = await db.query(
    `SELECT cs.id, cs.title, cs.units AS units, cs.activity_date,
            'submission' AS source, cs.status AS request_status,
            cs.provider, cs.category, NULL AS location
     FROM cpd_submissions cs
     WHERE cs.user_id = ? AND cs.deleted_at IS NULL`,
    [userId]
  );

  const combined = [...participations, ...submissions];
  combined.sort((a, b) => new Date(b.activity_date) - new Date(a.activity_date));
  return combined;
};

module.exports = {
  createActivity,
  findAllActivities,
  findActivityById,
  updateActivity,
  deleteActivity,
  registerParticipation,
  findParticipationByUser,
  findParticipationByActivity,
  checkAlreadyRegistered,
  findRecordByUser,
  recalculateUserRecord,
  findAllRequirements,
  upsertRequirement,
  createSubmission,
  findSubmissionsByUser,
  findAllSubmissions,
  findSubmissionById,
  reviewSubmission,
  getMemberCpdHistory,
};