// src/repositories/refreshToken.repository.js
const db = require("../configs/db");   // ✅ correct path

async function create(userId, token, expiresAt) {
  const sql = `
    INSERT INTO refresh_tokens (user_id, token, expires_at)
    VALUES (?, ?, ?)
  `;
  const [result] = await db.query(sql, [userId, token, expiresAt]);
  const [rows] = await db.query(
    `SELECT id, user_id, token, expires_at, created_at FROM refresh_tokens WHERE id = ?`,
    [result.insertId]
  );
  return rows[0];
}

async function revokeAllForUser(userId) {
  const sql = `DELETE FROM refresh_tokens WHERE user_id = ?`;
  await db.query(sql, [userId]);
}

async function findValidToken(token) {
  const sql = `
    SELECT id, user_id, token, expires_at
    FROM refresh_tokens
    WHERE token = ? AND expires_at > NOW()
  `;
  const [rows] = await db.query(sql, [token]);
  return rows[0] || null;
}

async function deleteToken(token) {
  const sql = `DELETE FROM refresh_tokens WHERE token = ?`;
  await db.query(sql, [token]);
}

async function deleteExpiredTokens() {
  const sql = `DELETE FROM refresh_tokens WHERE expires_at <= NOW()`;
  await db.query(sql);
}

module.exports = {
  create,
  revokeAllForUser,
  findValidToken,
  deleteToken,
  deleteExpiredTokens,
};