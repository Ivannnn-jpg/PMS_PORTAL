const repo = require('../repositories/accounting.repository');
const auditRepo = require('../repositories/audit.repository');

exports.getAll = async (query) => repo.findAll(query);

exports.getSummary = async (year) => repo.getSummary(year || new Date().getFullYear());

exports.getMonthlyBreakdown = async (year) => repo.getMonthlyBreakdown(year || new Date().getFullYear());

exports.create = async (data, userId) => {
  if (!data.description || !data.type || !data.amount)
    throw { status: 400, message: 'description, type, and amount are required' };
  if (!['income', 'expense'].includes(data.type))
    throw { status: 400, message: 'type must be income or expense' };
  
  const id = await repo.create({
    ...data,
    transaction_date: data.transaction_date || new Date().toISOString().slice(0,10)
  }, userId);
  
  await auditRepo.log(userId, `Recorded ${data.type}: ${data.description} — ₱${data.amount}`);
  return id;
};

exports.update = async (id, data, userId) => {
  const exists = await repo.findById(id);
  if (!exists) throw { status: 404, message: 'Transaction not found' };
  
  await repo.update(id, data);
  await auditRepo.log(userId, `Updated transaction ID=${id}`);
  return repo.findById(id);
};

exports.remove = async (id, userId) => {
  const exists = await repo.findById(id);
  if (!exists) throw { status: 404, message: 'Transaction not found' };
  
  await repo.softDelete(id);
  await auditRepo.log(userId, `Deleted transaction ID=${id}`);
};