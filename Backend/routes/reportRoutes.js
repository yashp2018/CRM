const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/reportController');
const { auth } = require('../middleware/auth');

router.get('/dashboard', auth, getDashboardStats);

module.exports = router;
