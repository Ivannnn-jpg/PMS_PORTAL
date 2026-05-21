// controllers/cpd.controller.js
const cpdService = require('../services/cpd.service');

const handleControllerError = (res, err) => {
  const status = err.status || 500;
  res.status(status).json({ success: false, message: err.message });
};

// ==================== Activities ====================
const createActivity = async (req, res) => {
  try {
    const id = await cpdService.createActivity(req.body, req.user.id);
    res.status(201).json({ success: true, message: 'Activity created', id });
  } catch (err) { handleControllerError(res, err); }
};

const getAllActivities = async (req, res) => {
  try {
    const data = await cpdService.getAllActivities();
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const getActivityById = async (req, res) => {
  try {
    const data = await cpdService.getActivityById(req.params.id);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const updateActivity = async (req, res) => {
  try {
    const data = await cpdService.updateActivity(req.params.id, req.body, req.user.id);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const deleteActivity = async (req, res) => {
  try {
    await cpdService.deleteActivity(req.params.id, req.user.id);
    res.json({ success: true, message: 'Activity deleted' });
  } catch (err) { handleControllerError(res, err); }
};

// ==================== Participation ====================
const registerAttendance = async (req, res) => {
  try {
    const { cpd_activity_id, date_attended } = req.body;
    const id = await cpdService.registerAttendance(req.user.id, cpd_activity_id, date_attended);
    res.status(201).json({ success: true, message: 'Attendance registered', id });
  } catch (err) { handleControllerError(res, err); }
};

const getMyParticipation = async (req, res) => {
  try {
    const data = await cpdService.getMyParticipation(req.user.id);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const getActivityAttendees = async (req, res) => {
  try {
    const data = await cpdService.getActivityAttendees(req.params.activityId);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

// ==================== Records ====================
const getMyRecord = async (req, res) => {
  try {
    const data = await cpdService.getMyRecord(req.user.id);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const getUserRecord = async (req, res) => {
  try {
    const data = await cpdService.getUserRecord(req.params.userId);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const recalculateRecord = async (req, res) => {
  try {
    const data = await cpdService.recalculateRecord(req.params.userId, req.user.id);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

// ==================== Requirements ====================
const getRequirements = async (req, res) => {
  try {
    const data = await cpdService.getRequirements();
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const setRequirement = async (req, res) => {
  try {
    const { year, required_units } = req.body;
    await cpdService.setRequirement(year, required_units, req.user.id);
    res.json({ success: true, message: 'Requirement saved' });
  } catch (err) { handleControllerError(res, err); }
};

// ==================== Submissions (Member) ====================
const submitCpdRequest = async (req, res) => {
  try {
    const id = await cpdService.submitCpdRequest(req.user.id, req.body);
    res.status(201).json({ success: true, message: 'CPD request submitted', id });
  } catch (err) { handleControllerError(res, err); }
};

const getMySubmissions = async (req, res) => {
  try {
    const data = await cpdService.getMySubmissions(req.user.id);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

// ==================== Submissions (Admin) ====================
const getSubmissionById = async (req, res) => {
  try {
    const data = await cpdService.getSubmissionById(+req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'CPD submission not found' });
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
};

const getAllSubmissions = async (req, res) => {
  try {
    const { status = 'all', search = '', page = 1, limit = 20 } = req.query;
    const result = await cpdService.getAllSubmissions({ status, search, page: +page, limit: +limit });
    res.json({ success: true, ...result });
  } catch (err) { handleControllerError(res, err); }
};

const reviewSubmission = async (req, res) => {
  try {
    const { status, notes } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'status must be approved or rejected' });
    }
    const data = await cpdService.reviewSubmission(+req.params.id, status, req.user.id, notes);
    res.json({ success: true, message: `Submission ${status}`, data });
  } catch (err) { handleControllerError(res, err); }
};
const getMemberCpdHistory = async (req, res) => {
  try {
    const data = await cpdService.getMemberCpdHistory(req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    handleControllerError(res, err);
  }
};

// Innovation 4: CPD Compliance Alert Status
const getCpdAlertStatus = async (req, res) => {
  try {
    const data = await cpdService.getCpdAlertStatus(req.user.id);
    res.json({ success: true, data });
  } catch (err) { handleControllerError(res, err); }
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