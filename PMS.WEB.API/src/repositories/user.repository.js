// src/repositories/user.repository.js
const db = require("../configs/db");

exports.findByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

exports.getById = async (id) => {
  const [rows] = await db.query(
    `SELECT u.id, u.email, r.name AS role, mp.first_name, mp.middle_name, mp.last_name
     FROM users u
     JOIN roles r ON u.role_id = r.id
     LEFT JOIN member_profile mp ON u.id = mp.user_id
     WHERE u.id = ?`,
    [id]
  );
  return rows[0];
};

exports.findById = async (id) => {
  const [rows] = await db.query(
    "SELECT id, email, password_hash, role_id FROM users WHERE id = ?",
    [id]
  );
  return rows[0] || null;
};

exports.getAll = async () => {
  const [rows] = await db.query(
    `SELECT u.id, u.email, r.name AS role, mp.first_name, mp.middle_name, mp.last_name
     FROM users u
     JOIN roles r ON u.role_id = r.id
     LEFT JOIN member_profile mp ON u.id = mp.user_id`
  );
  return rows;
};

exports.createUser = async (user) => {
  const [result] = await db.query(
    `INSERT INTO users (email, password_hash, role_id) VALUES (?, ?, ?)`,
    [user.email, user.password_hash, user.role_id || 2]
  );
  return { id: result.insertId, email: user.email, role_id: user.role_id || 2 };
};

exports.updateUser = async (id, user) => {
  await db.query(
    `UPDATE users SET email = ?, password_hash = ?, role_id = ? WHERE id = ?`,
    [user.email, user.password_hash, user.role_id || 2, id]
  );
};

exports.deleteUser = async (id) => {
  await db.query(`DELETE FROM users WHERE id = ?`, [id]);
};

exports.updatePassword = async (id, password_hash) => {
  await db.query(`UPDATE users SET password_hash = ? WHERE id = ?`, [
    password_hash,
    id,
  ]);
};

// ---------- Reset Password ----------
exports.setResetToken = async (id, token, expiresAt) => {
  await db.query(
    `UPDATE users SET reset_token = ?, reset_token_expires = ? WHERE id = ?`,
    [token, expiresAt, id]
  );
};

exports.findByResetToken = async (token) => {
  const [rows] = await db.query(
    `SELECT id, email, reset_token_expires
     FROM users
     WHERE reset_token = ? AND reset_token_expires > NOW()`,
    [token]
  );
  return rows[0] || null;
};

exports.clearResetToken = async (id) => {
  await db.query(
    `UPDATE users SET reset_token = NULL, reset_token_expires = NULL WHERE id = ?`,
    [id]
  );
};

// ---------- OTP Email Verification ----------

/**
 * Store the 6-digit OTP in verification_token + verification_token_expires.
 * (Reuses the existing columns — no schema change needed.)
 */
exports.setVerificationToken = async (id, otp, expiresAt) => {
  await db.query(
    `UPDATE users
     SET verification_token = ?, verification_token_expires = ?
     WHERE id = ?`,
    [otp, expiresAt, id]
  );
};

/**
 * Look up a user by email + OTP, ensuring the OTP has not expired.
 * Returns the user row or null.
 */
exports.findByVerificationOtp = async (email, otp) => {
  const [rows] = await db.query(
    `SELECT id, email, email_verified
     FROM users
     WHERE email = ?
       AND verification_token = ?
       AND verification_token_expires > NOW()`,
    [email, otp]
  );
  return rows[0] || null;
};

/**
 * Legacy: look up by token string (kept for any other callers).
 * In the OTP flow this is not called directly, but kept for safety.
 */
exports.findByVerificationToken = async (token) => {
  const [rows] = await db.query(
    `SELECT id, email, email_verified, verification_token_expires
     FROM users
     WHERE verification_token = ? AND verification_token_expires > NOW()`,
    [token]
  );
  return rows[0] || null;
};

/** Mark the account as email-verified and clear the OTP. */
exports.markEmailVerified = async (id) => {
  await db.query(
    `UPDATE users
     SET email_verified = 1,
         verification_token = NULL,
         verification_token_expires = NULL
     WHERE id = ?`,
    [id]
  );
};

exports.findUnverifiedByEmail = async (email) => {
  const [rows] = await db.query(
    `SELECT id, email, email_verified
     FROM users
     WHERE email = ? AND email_verified = 0`,
    [email]
  );
  return rows[0] || null;
};