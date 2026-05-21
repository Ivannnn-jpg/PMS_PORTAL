const svc = require('../services/accounting.service');

const wrap = (fn) => async (req, res, next) => {
  try { await fn(req, res, next); }
  catch (err) { res.status(err.status || 500).json({ success: false, message: err.message }); }
};

exports.getAll = wrap(async (req, res) => {
  const result = await svc.getAll(req.query);
  res.json({ success: true, ...result });
});

exports.getSummary = wrap(async (req, res) => {
  const year = +req.query.year || new Date().getFullYear();
  const data = await svc.getSummary(year);
  res.json({ success: true, data });
});

exports.getMonthlyBreakdown = wrap(async (req, res) => {
  const year = +req.query.year || new Date().getFullYear();
  const data = await svc.getMonthlyBreakdown(year);
  res.json({ success: true, data });
});

exports.create = wrap(async (req, res) => {
  const id = await svc.create(req.body, req.user.id);
  res.status(201).json({ success: true, message: 'Transaction recorded', id });
});

exports.update = wrap(async (req, res) => {
  const data = await svc.update(+req.params.id, req.body, req.user.id);
  res.json({ success: true, data });
});

exports.remove = wrap(async (req, res) => {
  await svc.remove(+req.params.id, req.user.id);
  res.json({ success: true, message: 'Transaction deleted' });
});
