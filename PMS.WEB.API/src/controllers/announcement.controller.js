const service = require('../services/announcement.service');
const sse     = require('../utils/sse');

const getAll = async (req, res) => {
  try {
    const result = await service.getAll(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const getActive = async (req, res) => {
  try {
    const data = await service.getActiveForMembers();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await service.create(req.body, req.user.id);
    res.status(201).json({ success: true, data });
    sse.broadcast({ type: 'reload' }); // tell all clients to re-fetch notifications
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const togglePin = async (req, res) => {
  try {
    const data = await service.togglePin(req.params.id, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const toggleStatus = async (req, res) => {
  try {
    const data = await service.toggleStatus(req.params.id, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    await service.remove(req.params.id, req.user.id);
    res.json({ success: true, message: 'Announcement deleted' });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

module.exports = { getAll, getActive, getById, create, update, togglePin, toggleStatus, remove };