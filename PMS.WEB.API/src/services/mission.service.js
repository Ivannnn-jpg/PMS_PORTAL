const missionRepo = require('../repositories/mission.repository');
const auditRepo = require('../repositories/audit.repository');

const getAll = async (query) => missionRepo.findAll(query);

const getById = async (id) => {
  const m = await missionRepo.findById(id);
  if (!m) throw { status: 404, message: 'Mission not found' };
  return m;
};

const create = async (data, adminId) => {
  if (!data.title || !data.mission_date) throw { status: 400, message: 'title and mission_date are required' };
  const id = await missionRepo.create(data, adminId);
  await auditRepo.log(adminId, `Created medical mission: ${data.title}`);
  return id;
};

const update = async (id, data, adminId) => {
  const exists = await missionRepo.findById(id);
  if (!exists) throw { status: 404, message: 'Mission not found' };
  await missionRepo.update(id, data);
  await auditRepo.log(adminId, `Updated medical mission ID: ${id}`);
  return missionRepo.findById(id);
};

const remove = async (id, adminId) => {
  const exists = await missionRepo.findById(id);
  if (!exists) throw { status: 404, message: 'Mission not found' };
  await missionRepo.softDelete(id);
  await auditRepo.log(adminId, `Deleted medical mission ID: ${id}`);
};

const enroll = async (userId, missionId) => {
  const mission = await missionRepo.findById(missionId);
  if (!mission) throw { status: 404, message: 'Mission not found' };
  if (mission.status === 'completed' || mission.status === 'cancelled')
    throw { status: 400, message: 'Cannot enroll in a completed or cancelled mission' };
  const already = await missionRepo.checkEnrolled(userId, missionId);
  if (already) throw { status: 409, message: 'Already enrolled in this mission' };
  await missionRepo.enroll(userId, missionId);
  await auditRepo.log(userId, `Enrolled in mission ID: ${missionId}`);
};

const unenroll = async (userId, missionId) => {
  const mission = await missionRepo.findById(missionId);
  if (!mission) throw { status: 404, message: 'Mission not found' };
  if (mission.status === 'completed') throw { status: 400, message: 'Cannot withdraw from a completed mission' };
  await missionRepo.unenroll(userId, missionId);
  await auditRepo.log(userId, `Withdrew from mission ID: ${missionId}`);
};

const getMyEnrollments = async (userId) => missionRepo.findMyEnrollments(userId);

const getVolunteers = async (missionId, adminId) => {
  const mission = await missionRepo.findById(missionId);
  if (!mission) throw { status: 404, message: 'Mission not found' };
  return missionRepo.getMissionVolunteers(missionId);
};

module.exports = { getAll, getById, create, update, remove, enroll, unenroll, getMyEnrollments, getVolunteers };
