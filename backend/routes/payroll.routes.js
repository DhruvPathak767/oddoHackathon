const express = require('express');
const { body } = require('express-validator');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');
const { createPayroll, getMyPayroll, getAllPayroll } = require('../controller/payroll.controller');

const router = express.Router();

const payrollValidation = [
  body('employeeId').notEmpty().withMessage('Employee ID is required'),
  body('basicSalary').isNumeric().withMessage('Basic salary must be numeric'),
  body('allowances').isNumeric().withMessage('Allowances must be numeric'),
  body('deductions').isNumeric().withMessage('Deductions must be numeric'),
  body('month').notEmpty().withMessage('Month is required'),
  body('year').isInt().withMessage('Year must be an integer')
];

// Employee
router.get('/me', authenticate, getMyPayroll);

// Admin/HR
router.post('/', [
  authenticate,
  authorizeRoles('ADMIN'),
  payrollValidation
], createPayroll);

router.get('/', [
  authenticate,
  authorizeRoles('ADMIN', 'HR')
], getAllPayroll);

module.exports = router;
