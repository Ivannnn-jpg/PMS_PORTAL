const missionService = require('../services/mission.service');
const reputationSvc  = require('../services/reputation.service');

const wrap = (fn) => async (req, res, next) => {
  try { await fn(req, res, next); }
  catch (err) { res.status(err.status || 500).json({ success: false, message: err.message }); }
};

exports.getAll = wrap(async (req, res) => {
  const data = await missionService.getAll(req.query);
  res.json({ success: true, data });
});

exports.getById = wrap(async (req, res) => {
  const data = await missionService.getById(+req.params.id);
  res.json({ success: true, data });
});

exports.create = wrap(async (req, res) => {
  const id = await missionService.create(req.body, req.user.id);
  res.status(201).json({ success: true, message: 'Mission created', id });
});

exports.update = wrap(async (req, res) => {
  const data = await missionService.update(+req.params.id, req.body, req.user.id);
  res.json({ success: true, data });
});

exports.remove = wrap(async (req, res) => {
  await missionService.remove(+req.params.id, req.user.id);
  res.json({ success: true, message: 'Mission deleted' });
});

exports.enroll = wrap(async (req, res) => {
  const missionId = +req.params.id;
  await missionService.enroll(req.user.id, missionId);
  reputationSvc.awardPoints(req.user.id, 'mission_joined', missionId).catch(() => {});
  res.status(201).json({ success: true, message: 'Enrolled as volunteer' });
});

exports.unenroll = wrap(async (req, res) => {
  await missionService.unenroll(req.user.id, +req.params.id);
  res.json({ success: true, message: 'Withdrawn from mission' });
});

exports.getMyEnrollments = wrap(async (req, res) => {
  const data = await missionService.getMyEnrollments(req.user.id);
  res.json({ success: true, data });
});

exports.getVolunteers = wrap(async (req, res) => {
  const data = await missionService.getVolunteers(+req.params.id, req.user.id);
  res.json({ success: true, data });
});
