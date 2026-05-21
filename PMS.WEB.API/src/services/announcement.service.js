const repo = require('../repositories/announcement.repository');
const auditRepo = require('../repositories/audit.repository');

const getAll = async (query) => repo.findAll(query);

const getActiveForMembers = async () => repo.findActiveForMembers();

const getById = async (id) => {
  const ann = await repo.findById(id);
  if (!ann) throw { status: 404, message: 'Announcement not found' };
  return ann;
};

const create = async (data, adminId) => {
  if (!data.title || !data.preview || !data.full_content || !data.date) {
    throw { status: 400, message: 'title, preview, full_content, and date are required' };
  }
  const id = await repo.create({ ...data, created_by: adminId });
  await auditRepo.log(adminId, `Created announcement: ${data.title}`);
  return repo.findById(id);
};

const update = async (id, data, adminId) => {
  const exists = await repo.findById(id);
  if (!exists) throw { status: 404, message: 'Announcement not found' };
  await repo.update(id, data);
  await auditRepo.log(adminId, `Updated announcement ID: ${id}`);
  return repo.findById(id);
};

const togglePin = async (id, adminId) => {
  const ann = await repo.findById(id);
  if (!ann) throw { status: 404, message: 'Announcement not found' };
  await repo.updatePin(id, !ann.is_pinned);
  await auditRepo.log(adminId, `Toggled pin on announcement ID: ${id}`);
  return repo.findById(id);
};

const toggleStatus = async (id, adminId) => {
  const ann = await repo.findById(id);
  if (!ann) throw { status: 404, message: 'Announcement not found' };
  const newStatus = ann.status === 'active' ? 'inactive' : 'active';
  await repo.updateStatus(id, newStatus);
  await auditRepo.log(adminId, `Toggled status on announcement ID: ${id} → ${newStatus}`);
  return repo.findById(id);
};

const remove = async (id, adminId) => {
  const exists = await repo.findById(id);
  if (!exists) throw { status: 404, message: 'Announcement not found' };
  await repo.softDelete(id);
  await auditRepo.log(adminId, `Deleted announcement ID: ${id}`);
};

module.exports = { getAll, getActiveForMembers, getById, create, update, togglePin, toggleStatus, remove };