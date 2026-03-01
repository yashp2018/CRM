const express = require('express');
const router = express.Router();
const { getAllLoanTypes, createLoanType, updateLoanType, deleteLoanType } = require('../controllers/loanTypeController');
const { auth, authorize } = require('../middleware/auth');

router.get('/', auth, getAllLoanTypes);
router.post('/', auth, authorize('admin', 'manager'), createLoanType);
router.put('/:id', auth, authorize('admin', 'manager'), updateLoanType);
router.delete('/:id', auth, authorize('admin', 'manager'), deleteLoanType);

module.exports = router;
