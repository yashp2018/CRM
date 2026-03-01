const { body, param, query } = require('express-validator');

const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

const registerValidation = [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('role').isIn(['admin', 'manager', 'staff']).withMessage('Invalid role')
];

const customerValidation = [
  body('full_name').trim().isLength({ min: 2, max: 150 }).withMessage('Name must be 2-150 characters'),
  body('mobile_number').matches(/^[0-9]{10}$/).withMessage('Mobile number must be 10 digits'),
  body('loan_type_id').isInt({ min: 1 }).withMessage('Valid loan type required'),
  body('assigned_to').optional().isInt({ min: 1 }).withMessage('Valid user ID required')
];

const callCompleteValidation = [
  body('leadId').isInt({ min: 1 }).withMessage('Valid lead ID required'),
  body('call_status').isIn(['answered', 'not_answered', 'busy', 'switched_off']).withMessage('Invalid call status'),
  body('result').isIn(['CONNECTED', 'NOT_CONNECTED']).withMessage('Invalid result'),
  body('notes').optional().trim().isLength({ max: 1000 }).withMessage('Notes too long')
];

const idValidation = [
  param('id').isInt({ min: 1 }).withMessage('Valid ID required')
];

module.exports = {
  loginValidation,
  registerValidation,
  customerValidation,
  callCompleteValidation,
  idValidation
};
