const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/mission.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// Member: browse + enrollment
router.get('/',        authenticate, ctrl.getAll);
router.get('/my',      authenticate, ctrl.getMyEnrollments);
router.get('/:id',     authenticate, ctrl.getById);
router.post('/:id/enroll',   authenticate, ctrl.enroll);
router.delete('/:id/enroll', authenticate, ctrl.unenroll);

// Admin: full CRUD + volunteer list
router.post('/',    authenticate, requireRole('admin'), ctrl.create);
router.put('/:id',  authenticate, requireRole('admin'), ctrl.update);
router.delete('/:id', authenticate, requireRole('admin'), ctrl.remove);
router.get('/:id/volunteers', authenticate, requireRole('admin'), ctrl.getVolunteers);

module.exports = router;
