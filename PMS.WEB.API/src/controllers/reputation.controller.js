const svc = require('../services/reputation.service');

const wrap = (fn) => async (req, res, next) => {
  try { await fn(req, res, next); } catch (err) { next(err); }
};

exports.getMyReputation = wrap(async (req, res) => {
  const data = await svc.getMyReputation(req.user.id);
  res.json({ success: true, data });
});

exports.getLeaderboard = wrap(async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 20, 100);
  const data  = await svc.getLeaderboard(limit);
  res.json({ success: true, data });
});

exports.getAllBadges = wrap(async (req, res) => {
  const data = await svc.getAllBadges();
  res.json({ success: true, data });
});

// Internal / admin endpoint — awards points manually if needed
exports.awardPoints = wrap(async (req, res) => {
  const { userId, action, refId, note } = req.body;
  if (!userId || !action || !refId) {
    return res.status(400).json({ success: false, message: 'userId, action and refId are required' });
  }
  const result = await svc.awardPoints(userId, action, refId, note);
  res.json({ success: true, data: result });
});

exports.recalculate = wrap(async (req, res) => {
  const uid  = parseInt(req.params.userId) || req.user.id;
  const data = await svc.recalculate(uid);
  res.json({ success: true, data });
});
