const express = require('express');
const router = express.Router();
const { getAllCustomers, getCustomerById, createCustomer, updateCustomerDetails, updateCustomerStatus, deleteCustomer } = require('../controllers/customerController');
const { auth, authorize } = require('../middleware/auth');

router.get('/', auth, getAllCustomers);
router.get('/:id', auth, getCustomerById);
router.post('/', auth, authorize('admin', 'manager'), createCustomer);
router.put('/:id/details', auth, updateCustomerDetails);
router.patch('/:id/status', auth, updateCustomerStatus);
router.delete('/:id', auth, authorize('admin', 'manager'), deleteCustomer);

module.exports = router;
