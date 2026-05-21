const db = require('../configs/db');

const findAll = async ({ year, type = 'all', category = '', search = '', page = 1, limit = 50 } = {}) => {
  const offset = (page - 1) * limit;
  let where = 'deleted_at IS NULL';
  const params = [];

  if (year)              { where += ' AND YEAR(transaction_date) = ?'; params.push(year); }
  if (type !== 'all')    { where += ' AND type = ?'; params.push(type); }
  if (category)          { where += ' AND category = ?'; params.push(category); }
  if (search)            { where += ' AND (description LIKE ? OR recorded_by LIKE ?)'; const l = `%${search}%`; params.push(l, l); }

  // CRITICAL: ensure limit & offset are numbers
  const numericLimit = Number(limit);
  const numericOffset = Number(offset);

  const [rows] = await db.query(
    `SELECT * FROM accounting_transactions WHERE ${where} ORDER BY transaction_date DESC LIMIT ? OFFSET ?`,
    [...params, numericLimit, numericOffset]
  );

  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total FROM accounting_transactions WHERE ${where}`, params
  );

  return { data: rows, total, page, limit: numericLimit };
};

const findById = async (id) => {
  const [rows] = await db.query('SELECT * FROM accounting_transactions WHERE id = ? AND deleted_at IS NULL', [id]);
  return rows[0] || null;
};

const create = async (data, userId) => {
  const { description, category, type, amount, transaction_date, reference_no } = data;
  const [result] = await db.query(
    `INSERT INTO accounting_transactions (description, category, type, amount, transaction_date, reference_no, recorded_by)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [description, category || null, type, amount, transaction_date || new Date(), reference_no || null, userId]
  );
  return result.insertId;
};

const update = async (id, data) => {
  const { description, category, type, amount, transaction_date, reference_no } = data;
  const [result] = await db.query(
    `UPDATE accounting_transactions SET description=?, category=?, type=?, amount=?, transaction_date=?, reference_no=?
     WHERE id=? AND deleted_at IS NULL`,
    [description, category || null, type, amount, transaction_date, reference_no || null, id]
  );
  return result.affectedRows > 0;
};

const softDelete = async (id) => {
  const [result] = await db.query(
    'UPDATE accounting_transactions SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL', [id]
  );
  return result.affectedRows > 0;
};

const getSummary = async (year) => {
  const [[income]] = await db.query(
    `SELECT COALESCE(SUM(amount),0) AS total FROM accounting_transactions 
     WHERE type='income' AND YEAR(transaction_date)=? AND deleted_at IS NULL`,
    [year]
  );
  const [[expense]] = await db.query(
    `SELECT COALESCE(SUM(amount),0) AS total FROM accounting_transactions 
     WHERE type='expense' AND YEAR(transaction_date)=? AND deleted_at IS NULL`,
    [year]
  );
  const [[dues]] = await db.query(
    `SELECT COALESCE(SUM(amount),0) AS collected FROM accounting_transactions
     WHERE category='Membership Dues' AND type='income' AND YEAR(transaction_date)=? AND deleted_at IS NULL`,
    [year]
  );
  const [[{ total_members }]] = await db.query(`SELECT COUNT(*) AS total_members FROM member_profile`);
  const [[{ paid_members }]] = await db.query(
    `SELECT COUNT(DISTINCT reference_no) AS paid_members FROM accounting_transactions
     WHERE category='Membership Dues' AND type='income' AND YEAR(transaction_date)=? AND deleted_at IS NULL`,
    [year]
  );
  return {
    income: income.total,
    expenses: expense.total,
    balance: income.total - expense.total,
    dues_collected: dues.collected,
    total_members,
    paid_members,
  };
};

const getMonthlyBreakdown = async (year) => {
  const [rows] = await db.query(
    `SELECT MONTH(transaction_date) AS month, type, SUM(amount) AS total
     FROM accounting_transactions
     WHERE YEAR(transaction_date) = ? AND deleted_at IS NULL
     GROUP BY MONTH(transaction_date), type
     ORDER BY MONTH(transaction_date)`,
    [year]
  );
  const monthlyMap = {};
  for (const row of rows) {
    if (!monthlyMap[row.month]) monthlyMap[row.month] = { month: row.month, income: 0, expenses: 0 };
    if (row.type === 'income') monthlyMap[row.month].income = row.total;
    else if (row.type === 'expense') monthlyMap[row.month].expenses = row.total;
  }
  return Object.values(monthlyMap);
};

module.exports = { findAll, findById, create, update, softDelete, getSummary, getMonthlyBreakdown };