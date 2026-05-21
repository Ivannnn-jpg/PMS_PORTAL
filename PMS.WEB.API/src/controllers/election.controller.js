const electionService = require('../services/election.service');

const wrap = (fn) => async (req, res, next) => {
  try { await fn(req, res, next); }
  catch (err) { res.status(err.status || 500).json({ success: false, message: err.message }); }
};

exports.getAll = wrap(async (req, res) => {
  const [rows] = await require('../configs/db').query(
    `SELECT e.*,
            (SELECT COUNT(DISTINCT voter_id) FROM election_votes v WHERE v.election_id = e.id) AS votes_cast,
            (SELECT COUNT(*) FROM users WHERE role_id = 2) AS total_voters
     FROM elections e ORDER BY e.created_at DESC`
  );
  res.json({ success: true, data: rows });
});

exports.getActive = wrap(async (req, res) => {
  const data = await electionService.getActive(req.user.id);
  res.json({ success: true, data });
});

exports.getHistory = wrap(async (req, res) => {
  const data = await electionService.getHistory();
  res.json({ success: true, data });
});

exports.getResults = wrap(async (req, res) => {
  const data = await electionService.getResults(+req.params.id);
  res.json({ success: true, data });
});

exports.create = wrap(async (req, res) => {
  const id = await electionService.create(req.body, req.user.id);
  res.status(201).json({ success: true, message: 'Election created', id });
});

exports.setStatus = wrap(async (req, res) => {
  const { status } = req.body;
  if (!['draft', 'active', 'closed'].includes(status))
    return res.status(400).json({ success: false, message: 'status must be draft, active, or closed' });
  await electionService.setStatus(+req.params.id, status, req.user.id);
  res.json({ success: true, message: `Election ${status}` });
});

exports.addPosition = wrap(async (req, res) => {
  const { name, max_votes, sort_order } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'name is required' });
  const id = await electionService.addPosition(+req.params.id, name, max_votes, sort_order, req.user.id);
  res.status(201).json({ success: true, message: 'Position added', id });
});

exports.addCandidate = wrap(async (req, res) => {
  if (!req.body.name) return res.status(400).json({ success: false, message: 'name is required' });
  const id = await electionService.addCandidate(+req.params.positionId, req.body, req.user.id);
  res.status(201).json({ success: true, message: 'Candidate added', id });
});

exports.castVote = wrap(async (req, res) => {
  const { votes } = req.body;
  if (!Array.isArray(votes) || !votes.length)
    return res.status(400).json({ success: false, message: 'votes array is required' });
  await electionService.castVote(+req.params.id, req.user.id, votes);
  res.json({ success: true, message: 'Vote cast successfully' });
});

exports.deleteElection = wrap(async (req, res) => {
  const db = require('../configs/db');
  const id = +req.params.id;
  // Cascade: delete votes, candidates, positions, then election
  await db.query('DELETE FROM election_votes WHERE election_id = ?', [id]);
  const [positions] = await db.query('SELECT id FROM election_positions WHERE election_id = ?', [id]);
  for (const pos of positions) {
    await db.query('DELETE FROM election_candidates WHERE position_id = ?', [pos.id]);
  }
  await db.query('DELETE FROM election_positions WHERE election_id = ?', [id]);
  const [result] = await db.query('DELETE FROM elections WHERE id = ?', [id]);
  if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Election not found' });
  res.json({ success: true, message: 'Election deleted' });
});
