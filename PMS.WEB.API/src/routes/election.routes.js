const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/election.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// Member: view + vote
router.get('/active',        authenticate, ctrl.getActive);
router.get('/history',       authenticate, ctrl.getHistory);
router.get('/:id/results',   authenticate, ctrl.getResults);
router.post('/:id/vote',     authenticate, ctrl.castVote);

// Admin: CRUD + positions + candidates
router.get('/',              authenticate, requireRole('admin'), ctrl.getAll);
router.post('/',             authenticate, requireRole('admin'), ctrl.create);
router.put('/:id/status',    authenticate, requireRole('admin'), ctrl.setStatus);
router.post('/:id/positions', authenticate, requireRole('admin'), ctrl.addPosition);
router.post('/positions/:positionId/candidates', authenticate, requireRole('admin'), ctrl.addCandidate);
router.delete('/:id',        authenticate, requireRole('admin'), ctrl.deleteElection);

module.exports = router;
