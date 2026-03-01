const express = require('express');
const router = express.Router();
const { login, register, getProfile } = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const { loginValidation, registerValidation } = require('../middleware/validation');
const validate = require('../middleware/validator');

router.post('/login', loginValidation, validate, login);
router.post('/register', registerValidation, validate, register);
router.get('/profile', auth, getProfile);

module.exports = router;
