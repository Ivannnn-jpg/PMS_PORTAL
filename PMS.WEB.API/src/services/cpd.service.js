// services/cpd.service.js
const cpdRepo        = require('../repositories/cpd.repository');
const auditRepo      = require('../repositories/audit.repository');
const { SUBMISSION_STATUS } = require('../constants/cpd.constants');
const reputationSvc  = require('./reputation.service');

// ==================== Activities ====================
const createActivity = async (data, adminId) => {
  const id = await cpdRepo.createActivity({ ...data, created_by: adminId });
  await auditRepo.log(adminId, `Created CPD activity: ${data.title}`);
  return id;
};

const getAllActivities = async () => cpdRepo.findAllActivities();

const getActivityById = async (id) => {
  const activity = await cpdRepo.findActivityById(id);
  if (!activity) throw new AppError('Activity not found', 404);
  return activity;
};

const updateActivity = async (id, data, adminId) => {
  const exists = await cpdRepo.findActivityById(id);
  if (!exists) throw new AppError('Activity not found', 404);
  await cpdRepo.updateActivity(id, data);
  await auditRepo.log(adminId, `Updated CPD activity ID: ${id}`);
  return cpdRepo.findActivityById(id);
};

const deleteActivity = async (id, adminId) => {
  const exists = await cpdRepo.findActivityById(id);
  if (!exists) throw new AppError('Activity not found', 404);
  await cpdRepo.deleteActivity(id);
  await auditRepo.log(adminId, `Deleted CPD activity ID: ${id}`);
};

// ==================== Participation ====================
const registerAttendance = async (userId, cpd_activity_id, date_attended) => {
  const activity = await cpdRepo.findActivityById(cpd_activity_id);
  if (!activity) throw new AppError('CPD activity not found', 404);

  const alreadyRegistered = await cpdRepo.checkAlreadyRegistered(userId, cpd_activity_id);
  if (alreadyRegistered) throw new AppError('Already registered for this activity', 409);

  const id = await cpdRepo.registerParticipation({
    user_id: userId,
    cpd_activity_id,
    date_attended,
  });

  await cpdRepo.recalculateUserRecord(userId);
  await auditRepo.log(userId, `Registered attendance for CPD activity ID: ${cpd_activity_id}`);
  return id;
};

const getMyParticipation = async (userId) => cpdRepo.getMemberCpdHistory(userId);

const getActivityAttendees = async (activityId) => {
  const activity = await cpdRepo.findActivityById(activityId);
  if (!activity) throw new AppError('Activity not found', 404);
  return cpdRepo.findParticipationByActivity(activityId);
};

// ==================== Records ====================
const getMyRecord = async (userId) => {
  let record = await cpdRepo.findRecordByUser(userId);
  if (!record) record = await cpdRepo.recalculateUserRecord(userId);
  return record;
};

const getUserRecord = async (userId) => {
  const record = await cpdRepo.findRecordByUser(userId);
  if (!record) throw new AppError('No CPD record found for this user', 404);
  return record;
};

const recalculateRecord = async (userId, adminId) => {
  const result = await cpdRepo.recalculateUserRecord(userId);
  await auditRepo.log(adminId, `Recalculated CPD record for user ID: ${userId}`);
  return result;
};

// ==================== Requirements ====================
const getRequirements = async () => cpdRepo.findAllRequirements();

const setRequirement = async (year, required_units, adminId) => {
  await cpdRepo.upsertRequirement(year, required_units);
  await auditRepo.log(adminId, `Set CPD requirement for ${year}: ${required_units} units`);
};

// ==================== Submissions (Member) ====================
const submitCpdRequest = async (userId, data) => {
  if (data.units > 50) throw new AppError('Units cannot exceed 50', 400);
  const id = await cpdRepo.createSubmission(userId, data);
  await auditRepo.log(userId, `Submitted CPD request: ${data.title}`);
  return id;
};

const getMySubmissions = async (userId) => cpdRepo.findSubmissionsByUser(userId);

// ==================== Submissions (Admin) ====================
const getSubmissionById = async (id) => cpdRepo.findSubmissionById(id);

const getAllSubmissions = async (query) => cpdRepo.findAllSubmissions(query);

const reviewSubmission = async (id, status, adminId, notes) => {
  const sub = await cpdRepo.findSubmissionById(id);
  if (!sub) throw new AppError('CPD submission not found', 404);
  if (sub.status !== SUBMISSION_STATUS.PENDING) {
    throw new AppError('Only pending submissions can be reviewed', 400);
  }
  await cpdRepo.reviewSubmission(id, status, adminId, notes);
  await auditRepo.log(adminId, `${status} CPD submission ID=${id} for ${sub.full_name}`);
  if (status === 'approved') {
    reputationSvc.awardPoints(sub.user_id, 'cpd_approved', id).catch(() => {});
  }
  return cpdRepo.findSubmissionById(id);
};

// Custom AppError (can be moved to a separate file)
class AppError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}
const getMemberCpdHistory = async (userId) => cpdRepo.getMemberCpdHistory(userId);

// Innovation 4: CPD Compliance Alert + Predictive Pace
const getCpdAlertStatus = async (userId) => {
  const history = await cpdRepo.getMemberCpdHistory(userId);

  const REQUIRED = 45;
  const CYCLE_START = new Date('2024-01-01T00:00:00'); // PRC 3-year cycle start
  const DEADLINE    = new Date('2026-12-31T23:59:59');
  const now         = new Date();

  const daysLeft  = Math.max(0, Math.floor((DEADLINE - now) / (1000 * 60 * 60 * 24)));
  const daysTotal = Math.floor((DEADLINE - CYCLE_START) / (1000 * 60 * 60 * 24));
  const daysSpent = Math.floor((now - CYCLE_START) / (1000 * 60 * 60 * 24));
  const monthsSpent = Math.max(1, daysSpent / 30.44);
  const monthsLeft  = Math.max(0, daysLeft / 30.44);

  const approved = history.filter(
    h => h.source === 'participation' || (h.source === 'submission' && h.request_status === 'approved')
  );
  const earned = approved.reduce((sum, h) => sum + Number(h.units), 0);

  const compliance = Math.round((earned / REQUIRED) * 100);
  const remaining  = Math.max(0, REQUIRED - earned);

  // ── Predictive pace ─────────────────────────────────────────────────
  const currentMonthlyPace   = earned / monthsSpent;          // units/month so far
  const projectedTotal       = earned + currentMonthlyPace * monthsLeft;
  const projectedDeficiency  = Math.max(0, REQUIRED - projectedTotal);
  const requiredMonthlyPace  = monthsLeft > 0
    ? remaining / monthsLeft                                   // units/month needed
    : remaining;

  // ── Alert levels ────────────────────────────────────────────────────
  let level = 'on_track';
  if (compliance < 25 || daysLeft < 60 || projectedDeficiency > 20) level = 'critical';
  else if (compliance < 50 || daysLeft < 180 || projectedDeficiency > 5) level = 'warning';
  else if (compliance < 75 || daysLeft < 365 || projectedDeficiency > 0) level = 'caution';

  return {
    level, compliance, earned, remaining, required: REQUIRED, daysLeft, deadline: '2026-12-31',
    // Predictive fields
    currentMonthlyPace: Math.round(currentMonthlyPace * 10) / 10,
    projectedTotal:     Math.round(projectedTotal * 10) / 10,
    projectedDeficiency: Math.round(projectedDeficiency * 10) / 10,
    requiredMonthlyPace: Math.round(requiredMonthlyPace * 10) / 10,
    monthsLeft:          Math.round(monthsLeft),
  };
};

module.exports = {
  createActivity,
  getAllActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
  registerAttendance,
  getMyParticipation,
  getActivityAttendees,
  getMyRecord,
  getUserRecord,
  recalculateRecord,
  getRequirements,
  setRequirement,
  submitCpdRequest,
  getMySubmissions,
  getSubmissionById,
  getAllSubmissions,
  reviewSubmission,
  getMemberCpdHistory,
  getCpdAlertStatus,
};