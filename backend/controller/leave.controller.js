const Leave = require('../model/Leave');
const { validationResult } = require('express-validator');
const { sendLeaveStatusEmail } = require('../utils/email');

exports.applyLeave = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    // Basic date validation
    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({ success: false, message: 'End date cannot be before start date' });
    }

    const leaveId = await Leave.create({
      employee_id: req.user.id,
      leave_type: leaveType,
      start_date: startDate,
      end_date: endDate,
      reason
    });

    res.status(201).json({ success: true, message: 'Leave application submitted', leaveId });

  } catch (error) {
    console.error('Apply Leave Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getMyLeaves = async (req, res) => {
  try {
    const data = await Leave.findByUser(req.user.id);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('My Leaves Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllLeaves = async (req, res) => {
  try {
    const filters = { status: req.query.status };
    const data = await Leave.findAll(filters);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('All Leaves Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, comment } = req.body; // status: APPROVED or REJECTED

    if (!['APPROVED', 'REJECTED'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const leave = await Leave.findById(id);
    if (!leave) return res.status(404).json({ success: false, message: 'Leave not found' });

    const success = await Leave.updateStatus(id, status, comment);
    if (!success) return res.status(400).json({ success: false, message: 'Update failed' });

    // Send Email Notification
    if (leave.email) {
      await sendLeaveStatusEmail(leave.email, status);
    } else {
      console.warn('User email not found in leave record, skipping notification.');
    }

    res.json({ success: true, message: `Leave ${status.toLowerCase()} successfully` });

  } catch (error) {
    console.error('Update Leave Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
