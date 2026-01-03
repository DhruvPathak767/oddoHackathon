const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');
const { getAttendanceReport, getLeaveReport, getPayrollReport } = require('../controller/report.controller');

const router = express.Router();

router.get('/attendance', [authenticate, authorizeRoles('ADMIN', 'HR')], getAttendanceReport);
router.get('/leaves', [authenticate, authorizeRoles('ADMIN', 'HR')], getLeaveReport);
router.get('/payroll', [authenticate, authorizeRoles('ADMIN')], getPayrollReport);

module.exports = router;
