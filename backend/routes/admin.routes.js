const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');

const empCtrl = require('../controller/admin.employee.controller');
const attCtrl = require('../controller/admin.attendance.controller');
const leaveCtrl = require('../controller/admin.leave.controller');
const dashCtrl = require('../controller/admin.dashboard.controller');

const router = express.Router();

router.use(authenticate); // All admin routes require login

// --- Dashboard ---
router.get('/dashboard/summary', authorizeRoles('ADMIN', 'HR'), dashCtrl.getDashboardSummary);

// --- Employee Management ---
// List & View (Admin + HR)
router.get('/employees', authorizeRoles('ADMIN', 'HR'), empCtrl.getEmployees);
router.get('/employees/:id', authorizeRoles('ADMIN', 'HR'), empCtrl.getEmployeeProfile);

// Updates (Admin Only)
router.put('/employees/:id', authorizeRoles('ADMIN'), empCtrl.updateEmployeeDetails);
router.patch('/employees/:id/status', authorizeRoles('ADMIN'), empCtrl.changeEmployeeStatus);
router.patch('/employees/:id/role', authorizeRoles('ADMIN'), empCtrl.changeEmployeeRole);
router.post('/employees/:id/reset-password', authorizeRoles('ADMIN'), empCtrl.resetEmployeePassword);

// --- Attendance Management ---
router.get('/attendance', authorizeRoles('ADMIN', 'HR'), attCtrl.getAllAttendance);
router.patch('/attendance/:attendanceId', authorizeRoles('ADMIN', 'HR'), attCtrl.updateAttendance);

// --- Leave Management ---
// View Leaves (Admin + HR)
router.get('/leaves', authorizeRoles('ADMIN', 'HR'), leaveCtrl.getLeaves);

// Policies (Admin Only)
router.post('/leave-types', authorizeRoles('ADMIN'), leaveCtrl.createLeaveType);
router.get('/leave-types', authorizeRoles('ADMIN', 'HR'), leaveCtrl.getLeaveTypes);

// Balances (Admin Only)
router.post('/leave-balance', authorizeRoles('ADMIN'), leaveCtrl.assignLeaveBalance);
router.get('/leave-balance/:employeeId', authorizeRoles('ADMIN', 'HR'), leaveCtrl.getEmployeeBalance);

module.exports = router;
