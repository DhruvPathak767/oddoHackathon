const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');
const { checkIn, checkOut, getMyAttendance, getAllAttendance } = require('../controller/attendance.controller');

const router = express.Router();

// Employee Routes
router.post('/check-in', authenticate, checkIn);
router.post('/check-out', authenticate, checkOut);
router.get('/me', authenticate, getMyAttendance);

// Admin/HR Routes
router.get('/', [
  authenticate,
  authorizeRoles('ADMIN', 'HR')
], getAllAttendance);

module.exports = router;
