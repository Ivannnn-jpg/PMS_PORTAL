const repo = require('../repositories/digital-id.repository');

// Generate ID number: PMS-YYYY-XXXXX
const generateIdNumber = (userId) => {
  const year = new Date().getFullYear();
  return `PMS-${year}-${String(userId).padStart(5, '0')}`;
};

// Member requests a digital ID
const requestDigitalId = async (userId) => {
  const existing = await repo.getActiveRequest(userId);
  if (existing) {
    if (existing.status === 'pending') throw { status: 409, message: 'You already have a pending Digital ID request.' };
    if (existing.status === 'approved') throw { status: 409, message: 'Your Digital ID is already approved.' };
  }
  const id = await repo.createRequest(userId);
  return { requestId: id };
};

// Member gets their own request/ID
const getMyDigitalId = async (userId) => {
  const req = await repo.getMyRequest(userId);
  return req || null;
};

// Admin: list all requests
const getAllRequests = async (query) => {
  const { rows, total, counts } = await repo.getAllRequests(query);
  return { data: rows, total, counts };
};

// Admin: approve
const approveRequest = async (requestId, adminId) => {
  const req = await repo.getRequestById(requestId);
  if (!req) throw { status: 404, message: 'Request not found' };
  if (req.status !== 'pending') throw { status: 400, message: `Request is already ${req.status}` };

  const idNumber = generateIdNumber(req.user_id);
  const validFrom = new Date().toISOString().split('T')[0];
  const validUntilDate = new Date();
  validUntilDate.setFullYear(validUntilDate.getFullYear() + 2);
  const validUntil = validUntilDate.toISOString().split('T')[0];

  await repo.approveRequest(requestId, adminId, idNumber, validFrom, validUntil);
  return {
    idNumber,
    validFrom,
    validUntil,
    message: 'Digital ID approved successfully',
  };
};

// Admin: reject
const rejectRequest = async (requestId, adminId, reason) => {
  const req = await repo.getRequestById(requestId);
  if (!req) throw { status: 404, message: 'Request not found' };
  if (req.status !== 'pending') throw { status: 400, message: `Request is already ${req.status}` };
  if (!reason?.trim()) throw { status: 400, message: 'Rejection reason is required' };
  await repo.rejectRequest(requestId, adminId, reason.trim());
  return { message: 'Digital ID request rejected' };
};

module.exports = {
  requestDigitalId,
  getMyDigitalId,
  getAllRequests,
  approveRequest,
  rejectRequest,
};
