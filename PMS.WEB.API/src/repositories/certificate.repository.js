const db = require('../configs/db');

// ── Admin: issue ──────────────────────────────────────────────────────────────
const issueCertificate = async (data) => {
  const {
    user_id,
    type,
    title,
    issue_date,           // sent by frontend form
    expiry_date,
    description,
    issued_by,
    cpd_activity_id,      // optional — links cert to a CPD activity
  } = data;

  const resolvedDate = issue_date || new Date().toISOString().slice(0, 10);

  // Auto-generate certificate_no: CERT-YYYY-NNN
  const [[{ nextId }]] = await db.query(
    'SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM certificates'
  );
  const certNo = `CERT-${new Date().getFullYear()}-${String(nextId).padStart(3, '0')}`;

  const [result] = await db.query(
    `INSERT INTO certificates
       (user_id, title, type, certificate_no, issued_date, expiry_date,
        status, description, issued_by, cpd_activity_id)
     VALUES (?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)`,
    [
      user_id,
      title,
      type || 'cpd',
      certNo,
      resolvedDate,
      expiry_date  || null,
      description  || null,
      issued_by    || null,
      cpd_activity_id || null,
    ]
  );

  return { id: result.insertId, certificate_no: certNo };
};

// ── Admin: list all ───────────────────────────────────────────────────────────
const findAll = async ({ search = '', type = '', status = '', page = 1, limit = 50 } = {}) => {
  const pageNum  = Math.max(1, Number(page)  || 1);
  const limitNum = Math.max(1, Number(limit) || 50);
  const offset   = (pageNum - 1) * limitNum;

  let where    = '1=1';
  const params = [];

  if (search) {
    where += ` AND (
      mp.first_name LIKE ? OR mp.last_name LIKE ?
      OR c.title LIKE ? OR c.certificate_no LIKE ?
    )`;
    const l = `%${search}%`;
    params.push(l, l, l, l);
  }
  if (type)   { where += ' AND c.type = ?';   params.push(type); }
  if (status) { where += ' AND c.status = ?'; params.push(status); }

  const [rows] = await db.query(
    `SELECT
       c.id, c.user_id, c.type, c.title, c.certificate_no,
       c.issued_date  AS issue_date,
       c.expiry_date, c.status, c.description, c.created_at,
       CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS member_name,
       u.email,
       CONCAT('PMS-', LPAD(u.id, 4, '0')) AS membership_id
     FROM   certificates c
     JOIN   users u           ON c.user_id  = u.id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE  ${where}
     ORDER  BY c.created_at DESC, c.id DESC
     LIMIT  ? OFFSET ?`,
    [...params, limitNum, offset]
  );

  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total
     FROM   certificates c
     JOIN   users u           ON c.user_id  = u.id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE  ${where}`,
    params
  );

  const pages = Math.max(1, Math.ceil(total / limitNum));
  return { data: rows, total, page: pageNum, pages };
};

// ── Member: own certificates ──────────────────────────────────────────────────
const findCertificatesByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT
       c.id, c.user_id, c.type, c.title, c.certificate_no,
       c.issued_date  AS issue_date,
       c.expiry_date, c.status, c.description, c.created_at,
       CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS member_name,
       CONCAT('PMS-', LPAD(u.id, 4, '0')) AS membership_id
     FROM   certificates c
     JOIN   users u           ON c.user_id  = u.id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE  c.user_id = ?
     ORDER  BY c.created_at DESC, c.id DESC`,
    [userId]
  );
  return rows;
};

// ── Public verify ─────────────────────────────────────────────────────────────
const findCertificateById = async (id) => {
  const [rows] = await db.query(
    `SELECT
       c.id, c.user_id, c.type, c.title, c.certificate_no,
       c.issued_date  AS issue_date,
       c.expiry_date, c.status, c.description,
       CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS member_name,
       u.email
     FROM   certificates c
     JOIN   users u           ON c.user_id  = u.id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE  c.id = ?`,
    [id]
  );
  return rows[0] || null;
};

/**
 * Look up a certificate by its human-readable certificate_no.
 * Handles both:
 *   - Society-issued certs: stored in `certificates` table (e.g. "CERT-2025-001")
 *   - Event attendance certs: synthesised as "PMS-YYYY-REGID", resolved from event_registrations
 */
const findCertificateByCertNo = async (certNo) => {
  // 1. Try the certificates table first
  const [rows] = await db.query(
    `SELECT
       c.id, c.user_id, c.type, c.title, c.certificate_no,
       c.issued_date  AS issue_date,
       c.expiry_date, c.status, c.description,
       CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS member_name,
       u.email
     FROM   certificates c
     JOIN   users u           ON c.user_id  = u.id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE  c.certificate_no = ?`,
    [certNo]
  );
  if (rows[0]) return rows[0];

  // 2. Fallback: event attendance receipt (PMS-YYYY-REGID format)
  //    Extract the registration id from the suffix after the second hyphen
  const match = certNo.match(/^PMS-\d{4}-(\d+)$/);
  if (!match) return null;
  const regId = Number(match[1]);

  const [evRows] = await db.query(
    `SELECT
       er.id                                          AS id,
       er.user_id,
       'attendance'                                   AS type,
       e.title,
       ?                                              AS certificate_no,
       e.event_date                                   AS issue_date,
       NULL                                           AS expiry_date,
       'active'                                       AS status,
       NULL                                           AS description,
       CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS member_name,
       u.email,
       e.location                                     AS venue,
       er.check_in_time,
       er.check_out_time,
       e.cpd_units
     FROM   event_registrations er
     JOIN   events e             ON e.id = er.event_id
     JOIN   users u              ON u.id = er.user_id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE  er.id = ? AND er.check_out_time IS NOT NULL`,
    [certNo, regId]
  );
  return evRows[0] || null;
};

// ── Admin: revoke ─────────────────────────────────────────────────────────────
const revokeCertificate = async (id) => {
  const [result] = await db.query(
    `UPDATE certificates SET status = 'revoked' WHERE id = ? AND status = 'active'`,
    [id]
  );
  return result.affectedRows > 0;
};

// ── Admin: delete ─────────────────────────────────────────────────────────────
const deleteCertificate = async (id) => {
  const [result] = await db.query('DELETE FROM certificates WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// ── PIN Security ──────────────────────────────────────────────────────────────

/** Save/update the hashed PIN for a certificate */
const setPinHash = async (certId, pinHash) => {
  await db.query(
    `UPDATE certificates SET pin_hash = ?, pin_attempts = 0, locked_until = NULL WHERE id = ?`,
    [pinHash, certId]
  );
};

/** Get PIN security fields for a certificate */
const getPinData = async (certId) => {
  const [rows] = await db.query(
    `SELECT pin_hash, pin_attempts, locked_until FROM certificates WHERE id = ?`,
    [certId]
  );
  return rows[0] || null;
};

/** Increment failed attempt counter */
const incrementPinAttempts = async (certId) => {
  await db.query(
    `UPDATE certificates SET pin_attempts = pin_attempts + 1 WHERE id = ?`,
    [certId]
  );
};

/** Lock a certificate until a given datetime */
const lockCertificate = async (certId, lockedUntil) => {
  await db.query(
    `UPDATE certificates SET locked_until = ?, pin_attempts = 0 WHERE id = ?`,
    [lockedUntil, certId]
  );
};

/** Reset attempts after successful PIN (optionally unlock) */
const resetPinAttempts = async (certId) => {
  await db.query(
    `UPDATE certificates SET pin_attempts = 0, locked_until = NULL WHERE id = ?`,
    [certId]
  );
};

// ── Verify Sessions ───────────────────────────────────────────────────────────

/** Create a short-lived session token after successful PIN */
const createVerifySession = async (certId, token, expiresAt, ip) => {
  await db.query(
    `INSERT INTO certificate_verify_sessions (certificate_id, session_token, expires_at, ip_address)
     VALUES (?, ?, ?, ?)`,
    [certId, token, expiresAt, ip || null]
  );
};

/** Validate a session token — returns the session row or null */
const validateVerifySession = async (certId, token) => {
  const [rows] = await db.query(
    `SELECT * FROM certificate_verify_sessions
     WHERE certificate_id = ? AND session_token = ? AND expires_at > NOW()`,
    [certId, token]
  );
  return rows[0] || null;
};

/** Remove expired sessions (housekeeping) */
const purgeExpiredSessions = async () => {
  await db.query(
    `DELETE FROM certificate_verify_sessions WHERE expires_at <= NOW()`
  );
};

// ── Audit Log ─────────────────────────────────────────────────────────────────

/** Append an audit log entry */
const auditLog = async (certId, eventType, ip, userAgent) => {
  await db.query(
    `INSERT INTO certificate_audit_logs (certificate_id, event_type, ip_address, user_agent)
     VALUES (?, ?, ?, ?)`,
    [certId, eventType, ip || null, userAgent ? userAgent.slice(0, 500) : null]
  );
};

module.exports = {
  issueCertificate,
  findAll,
  findCertificatesByUser,
  findCertificateById,
  findCertificateByCertNo,
  revokeCertificate,
  deleteCertificate,
  // PIN security
  setPinHash,
  getPinData,
  incrementPinAttempts,
  lockCertificate,
  resetPinAttempts,
  // Sessions
  createVerifySession,
  validateVerifySession,
  purgeExpiredSessions,
  // Audit
  auditLog,
};
