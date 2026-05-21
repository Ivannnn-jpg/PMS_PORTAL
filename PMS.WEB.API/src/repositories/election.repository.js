const db = require('../configs/db');

// ── Elections ────────────────────────────────────────────────────
const findActive = async () => {
  const [rows] = await db.query(
    `SELECT * FROM elections WHERE status = 'active' ORDER BY created_at DESC LIMIT 1`
  );
  return rows[0] || null;
};

const findHistory = async () => {
  const [rows] = await db.query(
    `SELECT e.*,
            (SELECT COUNT(DISTINCT voter_id) FROM election_votes v WHERE v.election_id = e.id) AS votes_cast,
            (SELECT COUNT(*) FROM users WHERE role_id = 2) AS total_voters
     FROM elections e
     WHERE e.status = 'closed'
     ORDER BY e.end_date DESC`
  );
  return rows;
};

const findById = async (id) => {
  const [rows] = await db.query('SELECT * FROM elections WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async (data, adminId) => {
  const { title, description, start_date, end_date, status } = data;
  const [result] = await db.query(
    'INSERT INTO elections (title, description, start_date, end_date, status, created_by) VALUES (?, ?, ?, ?, ?, ?)',
    [title, description || null, start_date, end_date, status || 'draft', adminId]
  );
  return result.insertId;
};

const updateStatus = async (id, status) => {
  await db.query('UPDATE elections SET status = ? WHERE id = ?', [status, id]);
};

// ── Positions + Candidates ───────────────────────────────────────
const getBallot = async (electionId) => {
  const [positions] = await db.query(
    'SELECT * FROM election_positions WHERE election_id = ? ORDER BY sort_order, id',
    [electionId]
  );
  if (!positions.length) return [];

  const posIds = positions.map(p => p.id);
  const [candidates] = await db.query(
    `SELECT ec.*,
            (SELECT COUNT(*) FROM election_votes ev WHERE ev.candidate_id = ec.id) AS votes
     FROM election_candidates ec
     WHERE ec.position_id IN (${posIds.map(() => '?').join(',')})`,
    posIds
  );

  return positions.map(pos => ({
    ...pos,
    candidates: candidates.filter(c => c.position_id === pos.id),
  }));
};

const addPosition = async (electionId, name, maxVotes, sortOrder) => {
  const [result] = await db.query(
    'INSERT INTO election_positions (election_id, name, max_votes, sort_order) VALUES (?, ?, ?, ?)',
    [electionId, name, maxVotes || 1, sortOrder || 0]
  );
  return result.insertId;
};

const addCandidate = async (positionId, data) => {
  const { name, specialty, track, bio, photo_url } = data;
  const [result] = await db.query(
    'INSERT INTO election_candidates (position_id, name, specialty, track, bio, photo_url) VALUES (?, ?, ?, ?, ?, ?)',
    [positionId, name, specialty || null, track || null, bio || null, photo_url || null]
  );
  return result.insertId;
};

// ── Voting ───────────────────────────────────────────────────────
const hasVoted = async (electionId, voterId) => {
  const [rows] = await db.query(
    'SELECT id FROM election_votes WHERE election_id = ? AND voter_id = ? LIMIT 1',
    [electionId, voterId]
  );
  return rows.length > 0;
};

const castVotes = async (electionId, voterId, votes) => {
  // votes = [{ position_id, candidate_id }, ...]
  const values = votes.map(v => [electionId, voterId, v.position_id, v.candidate_id]);
  await db.query(
    'INSERT INTO election_votes (election_id, voter_id, position_id, candidate_id) VALUES ?',
    [values]
  );
};

const getResults = async (electionId) => {
  const ballot = await getBallot(electionId);
  const [[{ votes_cast }]] = await db.query(
    'SELECT COUNT(DISTINCT voter_id) AS votes_cast FROM election_votes WHERE election_id = ?',
    [electionId]
  );
  const [[{ total_voters }]] = await db.query('SELECT COUNT(*) AS total_voters FROM users WHERE role_id = 2');
  return { ballot, votes_cast, total_voters };
};

module.exports = {
  findActive, findHistory, findById, create, updateStatus,
  getBallot, addPosition, addCandidate,
  hasVoted, castVotes, getResults,
};
