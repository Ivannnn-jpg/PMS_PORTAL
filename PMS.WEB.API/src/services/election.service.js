const electionRepo = require('../repositories/election.repository');
const auditRepo = require('../repositories/audit.repository');

const getActive = async (userId) => {
  const election = await electionRepo.findActive();
  if (!election) return null;
  const ballot = await electionRepo.getBallot(election.id);
  const voted = userId ? await electionRepo.hasVoted(election.id, userId) : false;
  const [[{ votes_cast }]] = await require('../configs/db').query(
    'SELECT COUNT(DISTINCT voter_id) AS votes_cast FROM election_votes WHERE election_id = ?',
    [election.id]
  );
  const [[{ total_voters }]] = await require('../configs/db').query(
    'SELECT COUNT(*) AS total_voters FROM users WHERE role_id = 2'
  );
  return { ...election, ballot, has_voted: voted, votes_cast, total_voters };
};

const getHistory = async () => {
  const elections = await electionRepo.findHistory();
  return elections.map(e => ({
    ...e,
    turnout: e.total_voters > 0 ? Math.round((e.votes_cast / e.total_voters) * 100) : 0,
  }));
};

const getResults = async (electionId) => {
  const election = await electionRepo.findById(electionId);
  if (!election) throw { status: 404, message: 'Election not found' };
  const { ballot, votes_cast, total_voters } = await electionRepo.getResults(electionId);
  const turnout = total_voters > 0 ? Math.round((votes_cast / total_voters) * 100) : 0;
  return { ...election, ballot, votes_cast, total_voters, turnout };
};

const create = async (data, adminId) => {
  if (!data.title || !data.start_date || !data.end_date)
    throw { status: 400, message: 'title, start_date, and end_date are required' };
  const id = await electionRepo.create(data, adminId);
  await auditRepo.log(adminId, `Created election: ${data.title}`);
  return id;
};

const setStatus = async (id, status, adminId) => {
  const election = await electionRepo.findById(id);
  if (!election) throw { status: 404, message: 'Election not found' };
  await electionRepo.updateStatus(id, status);
  await auditRepo.log(adminId, `Set election ID=${id} status to: ${status}`);
};

const addPosition = async (electionId, name, maxVotes, sortOrder, adminId) => {
  const election = await electionRepo.findById(electionId);
  if (!election) throw { status: 404, message: 'Election not found' };
  const id = await electionRepo.addPosition(electionId, name, maxVotes, sortOrder);
  await auditRepo.log(adminId, `Added position "${name}" to election ID=${electionId}`);
  return id;
};

const addCandidate = async (positionId, data, adminId) => {
  const id = await electionRepo.addCandidate(positionId, data);
  await auditRepo.log(adminId, `Added candidate "${data.name}" to position ID=${positionId}`);
  return id;
};

const castVote = async (electionId, voterId, votes) => {
  const election = await electionRepo.findById(electionId);
  if (!election) throw { status: 404, message: 'Election not found' };
  if (election.status !== 'active') throw { status: 400, message: 'Election is not active' };

  const now = new Date();
  const start = new Date(election.start_date);
  const end = new Date(election.end_date);
  end.setHours(23, 59, 59, 999);
  if (now < start || now > end) throw { status: 400, message: 'Election is not open for voting at this time' };

  const alreadyVoted = await electionRepo.hasVoted(electionId, voterId);
  if (alreadyVoted) throw { status: 409, message: 'You have already cast your vote' };

  await electionRepo.castVotes(electionId, voterId, votes);
  await auditRepo.log(voterId, `Cast vote in election ID=${electionId}`);
};

module.exports = { getActive, getHistory, getResults, create, setStatus, addPosition, addCandidate, castVote };
