const db = require('../configs/db');

const findAll = async ({ search = '', priority = '', status = '', pinnedOnly = false, page = 1, limit = 50 } = {}) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 50;
  const offset = (pageNum - 1) * limitNum;
  let where = 'deleted_at IS NULL';
  const params = [];

  if (status && status !== 'all') { where += ' AND status = ?'; params.push(status); }
  if (priority && priority !== 'all') { where += ' AND priority = ?'; params.push(priority); }
  if (pinnedOnly) { where += ' AND is_pinned = 1'; }
  if (search) {
    where += ' AND (title LIKE ? OR preview LIKE ? OR full_content LIKE ?)';
    const like = `%${search}%`;
    params.push(like, like, like);
  }

  const [rows] = await db.query(
    `SELECT * FROM announcements WHERE ${where} ORDER BY is_pinned DESC, date DESC LIMIT ? OFFSET ?`,
    [...params, limitNum, offset]
  );
  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total FROM announcements WHERE ${where}`, params
  );

  return {
    data: rows.map(_parse),
    total,
    page: pageNum,
    limit: limitNum,
  };
};

const findActiveForMembers = async () => {
  const [rows] = await db.query(
    `SELECT * FROM announcements WHERE status = 'active' AND deleted_at IS NULL ORDER BY is_pinned DESC, date DESC`
  );
  return rows.map(_parse);
};

const findById = async (id) => {
  const [rows] = await db.query(
    'SELECT * FROM announcements WHERE id = ? AND deleted_at IS NULL', [id]
  );
  return rows[0] ? _parse(rows[0]) : null;
};

const create = async (data) => {
  const { title, preview, full_content, priority, date, author, tags, is_pinned, status, created_by } = data;
  const [result] = await db.query(
    `INSERT INTO announcements (title, preview, full_content, priority, date, author, tags, is_pinned, status, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, preview, full_content, priority || 'normal', date, author || 'Admin',
     JSON.stringify(tags || []), is_pinned ? 1 : 0, status || 'active', created_by]
  );
  return result.insertId;
};

const update = async (id, data) => {
  const { title, preview, full_content, priority, date, author, tags, is_pinned, status } = data;
  const [result] = await db.query(
    `UPDATE announcements SET title=?, preview=?, full_content=?, priority=?, date=?, author=?,
     tags=?, is_pinned=?, status=? WHERE id=? AND deleted_at IS NULL`,
    [title, preview, full_content, priority, date, author,
     JSON.stringify(tags || []), is_pinned ? 1 : 0, status, id]
  );
  return result.affectedRows > 0;
};

const updatePin = async (id, is_pinned) => {
  const [result] = await db.query(
    'UPDATE announcements SET is_pinned=? WHERE id=? AND deleted_at IS NULL', [is_pinned ? 1 : 0, id]
  );
  return result.affectedRows > 0;
};

const updateStatus = async (id, status) => {
  const [result] = await db.query(
    'UPDATE announcements SET status=? WHERE id=? AND deleted_at IS NULL', [status, id]
  );
  return result.affectedRows > 0;
};

const softDelete = async (id) => {
  const [result] = await db.query(
    'UPDATE announcements SET deleted_at=NOW() WHERE id=? AND deleted_at IS NULL', [id]
  );
  return result.affectedRows > 0;
};

const _parse = (row) => ({
  ...row,
  tags: typeof row.tags === 'string' ? JSON.parse(row.tags) : (row.tags || []),
  is_pinned: !!row.is_pinned,
});

module.exports = { findAll, findActiveForMembers, findById, create, update, updatePin, updateStatus, softDelete };