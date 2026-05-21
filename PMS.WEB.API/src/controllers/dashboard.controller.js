const dashboardService = require('../services/dashboard.service');

const wrap = (fn) => async (req, res, next) => {
  try { await fn(req, res, next); } catch (err) { next(err); }
};

exports.getStats = wrap(async (_req, res) => {
  const data = await dashboardService.getStats();
  res.json({ success: true, data });
});

exports.getMembershipGrowth = wrap(async (_req, res) => {
  const data = await dashboardService.getMembershipGrowth();
  res.json({ success: true, data });
});

exports.getRevenueByMonth = wrap(async (_req, res) => {
  const data = await dashboardService.getRevenueByMonth();
  res.json({ success: true, data });
});

exports.getRecentMembers = wrap(async (_req, res) => {
  const data = await dashboardService.getRecentMembers(5);
  res.json({ success: true, data });
});

exports.getRecentActivity = wrap(async (_req, res) => {
  const data = await dashboardService.getRecentActivity(10);
  res.json({ success: true, data });
});
