const express = require('express');
const router = express.Router();
const { getAllUsers, createUser, updateUser, deleteUser, getStaffUsers } = require('../controllers/userController');
const { auth, authorize } = require('../middleware/auth');

router.get('/', auth, authorize('admin', 'manager'), getAllUsers);
router.post('/', auth, authorize('admin'), createUser);
router.put('/:id', auth, authorize('admin'), updateUser);
router.delete('/:id', auth, authorize('admin'), deleteUser);
router.get('/staff', auth, authorize('admin', 'manager'), getStaffUsers);

module.exports = router;
