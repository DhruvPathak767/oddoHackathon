const express = require('express');
const { body } = require('express-validator');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');
const {
  createEmployee, getMe, updateMe,
  getAllEmployees, getEmployeeById, updateEmployee
} = require('../controller/employee.controller');

const router = express.Router();

// Validation Rules
const createEmployeeValidation = [
  body('employeeId').notEmpty().withMessage('Employee ID is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
  body('firstName').notEmpty().withMessage('First Name is required'),
];

// Routes

// 1. Get/Update Own Profile (Accessible by All Authenticated Users)
router.get('/me', authenticate, getMe);
router.put('/me', authenticate, updateMe);

// 2. Admin/HR Routes
// Create Employee
router.post('/', [
  authenticate,
  authorizeRoles('ADMIN', 'HR'),
  createEmployeeValidation
], createEmployee);

// Get All
router.get('/', [
  authenticate,
  authorizeRoles('ADMIN', 'HR')
], getAllEmployees);

// Get One
router.get('/:id', [
  authenticate,
  authorizeRoles('ADMIN', 'HR')
], getEmployeeById);

// Update One (Full)
router.put('/:id', [
  authenticate,
  authorizeRoles('ADMIN', 'HR')
], updateEmployee);

module.exports = router;
