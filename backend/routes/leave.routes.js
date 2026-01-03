const express = require('express');
const { body } = require('express-validator');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');
const { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus } = require('../controller/leave.controller');

const router = express.Router();

const leaveValidation = [
  body('leaveType').isIn(['PAID', 'SICK', 'UNPAID']).withMessage('Invalid leave type'),
  body('startDate').isDate().withMessage('Valid start date required'),
  body('endDate').isDate().withMessage('Valid end date required'),
  body('reason').notEmpty().withMessage('Reason is required')
];

// Employee
router.post('/', [authenticate, leaveValidation], applyLeave);
router.get('/me', authenticate, getMyLeaves);

// Admin/HR
router.get('/', [authenticate, authorizeRoles('ADMIN', 'HR')], getAllLeaves);
router.put('/:id/approve', [authenticate, authorizeRoles('ADMIN', 'HR')], (req, res) => {
  req.body.status = 'APPROVED';
  updateLeaveStatus(req, res);
});
router.put('/:id/reject', [authenticate, authorizeRoles('ADMIN', 'HR')], (req, res) => {
  req.body.status = 'REJECTED';
  updateLeaveStatus(req, res);
});

module.exports = router;
