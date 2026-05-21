const svc = require('../services/digital-id.service');

// Member: request a digital ID
const requestDigitalId = async (req, res) => {
  try {
    const data = await svc.requestDigitalId(req.user.id);
    res.status(201).json({ success: true, ...data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// Member: get own request / approved ID
const getMyDigitalId = async (req, res) => {
  try {
    const data = await svc.getMyDigitalId(req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: list all requests
const getAllRequests = async (req, res) => {
  try {
    const result = await svc.getAllRequests(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: approve
const approveRequest = async (req, res) => {
  try {
    const data = await svc.approveRequest(req.params.id, req.user.id);
    res.json({ success: true, ...data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// Admin: reject
const rejectRequest = async (req, res) => {
  try {
    const { reason } = req.body;
    const data = await svc.rejectRequest(req.params.id, req.user.id, reason);
    res.json({ success: true, ...data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

module.exports = { requestDigitalId, getMyDigitalId, getAllRequests, approveRequest, rejectRequest };
