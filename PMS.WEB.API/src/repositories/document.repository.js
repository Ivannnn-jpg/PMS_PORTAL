const db = require('../configs/db');

const saveDocument = async (data) => {
  const { user_id, file_name, file_path, file_type } = data;
  const [result] = await db.query(
    `INSERT INTO documents (user_id, file_name, file_path, file_type)
     VALUES (?, ?, ?, ?)`,
    [user_id, file_name, file_path, file_type]
  );
  return result.insertId;
};

const findDocumentsByUser = async (userId) => {
  const [rows] = await db.query(
    'SELECT * FROM documents WHERE user_id = ? ORDER BY uploaded_at DESC',
    [userId]
  );
  return rows;
};

const findDocumentById = async (id) => {
  const [rows] = await db.query('SELECT * FROM documents WHERE id = ?', [id]);
  return rows[0] || null;
};

const deleteDocument = async (id) => {
  const [result] = await db.query('DELETE FROM documents WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = { saveDocument, findDocumentsByUser, findDocumentById, deleteDocument };