const express = require('express');
const router = express.Router();
const { createCallLog, getCallLogs, getCallLogsByCustomer } = require('../controllers/callLogController');
const { auth } = require('../middleware/auth');

router.post('/', auth, createCallLog);
router.get('/', auth, getCallLogs);
router.get('/customer/:customerId', auth, getCallLogsByCustomer);

module.exports = router;
