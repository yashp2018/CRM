const express = require('express');
const router = express.Router();
const { getNextLead, startCall, completeCall, getDashboard } = require('../controllers/staffController');
const { startSession, endSession, startBreak, endBreak } = require('../controllers/sessionController');
const { auth, authorize } = require('../middleware/auth');
const { callCompleteValidation } = require('../middleware/validation');
const validate = require('../middleware/validator');

router.get('/dashboard', auth, authorize('staff'), getDashboard);
router.get('/leads/next', auth, authorize('staff'), getNextLead);
router.post('/call/start', auth, authorize('staff'), startCall);
router.post('/call/complete', auth, authorize('staff'), callCompleteValidation, validate, completeCall);

router.post('/session/start', auth, authorize('staff'), startSession);
router.post('/session/end', auth, authorize('staff'), endSession);
router.post('/break/start', auth, authorize('staff'), startBreak);
router.post('/break/end', auth, authorize('staff'), endBreak);

module.exports = router;
