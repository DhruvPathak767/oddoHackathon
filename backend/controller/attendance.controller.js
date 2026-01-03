const Attendance = require('../model/Attendance');
require('dotenv').config();

exports.checkIn = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const time = new Date().toTimeString().split(' ')[0]; // HH:MM:SS

    const { photo } = req.body;

    // Check if already checked in
    const existing = await Attendance.findToday(userId, today);
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already checked in today' });
    }

    await Attendance.checkIn(userId, today, time, photo);
    res.status(201).json({ success: true, message: 'Checked in successfully' });

  } catch (error) {
    console.error('Check In Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.checkOut = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date().toISOString().split('T')[0];
    const time = new Date().toTimeString().split(' ')[0];

    // Check if checked in
    const existing = await Attendance.findToday(userId, today);
    if (!existing) {
      return res.status(400).json({ success: false, message: 'You must check in first' });
    }
    if (existing.check_out) {
      return res.status(400).json({ success: false, message: 'You have already checked out today' });
    }

    await Attendance.checkOut(userId, today, time);
    res.status(200).json({ success: true, message: 'Checked out successfully' });

  } catch (error) {
    console.error('Check Out Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getMyAttendance = async (req, res) => {
  try {
    const { startDate, endDate } = req.query; // Supports daily/weekly/monthly views
    const data = await Attendance.findByUser(req.user.id, startDate, endDate);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('My Attendance Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllAttendance = async (req, res) => {
  try {
    const filters = {
      date: req.query.date,
      employeeId: req.query.employeeId,
      status: req.query.status
    };
    const data = await Attendance.findAll(filters);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('All Attendance Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
