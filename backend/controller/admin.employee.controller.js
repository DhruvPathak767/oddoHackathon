const User = require('../model/User');
const bcrypt = require('bcrypt');
const { sendVerificationEmail } = require('../utils/email'); // Utilizing existing email util
require('dotenv').config();

// List Employees with Filters
exports.getEmployees = async (req, res) => {
  try {
    const { search, department, status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { users, total } = await User.findWithFilters({
      search, department, status, limit, offset
    });

    res.json({
      success: true,
      data: users,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Admin List Employees Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get Full Profile
exports.getEmployeeProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    delete user.password;
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Admin Get Profile Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update Employee Details
exports.updateEmployeeDetails = async (req, res) => {
  try {
    const updates = req.body;
    // Protected fields
    delete updates.id;
    delete updates.password;
    delete updates.employee_id;
    delete updates.email; // Email change logic usually separate

    const success = await User.update(req.params.id, updates);
    if (!success) return res.status(400).json({ success: false, message: 'Update failed' });

    res.json({ success: true, message: 'Employee updated successfully' });
  } catch (error) {
    console.error('Admin Update Employee Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Activate/Deactivate
exports.changeEmployeeStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['ACTIVE', 'INACTIVE'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    await User.updateStatus(req.params.id, status);
    res.json({ success: true, message: `User marked as ${status}` });
  } catch (error) {
    console.error('Admin Change Status Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Change Role
exports.changeEmployeeRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['EMPLOYEE', 'HR', 'ADMIN'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }

    // Prevent self-demotion if you are the only admin? (Optional safety)
    if (req.user.id == req.params.id && role !== 'ADMIN') {
      // Basic check, though logic can be complex
      return res.status(400).json({ success: false, message: 'Cannot demote yourself' });
    }

    await User.updateRole(req.params.id, role);
    res.json({ success: true, message: `User role updated to ${role}` });
  } catch (error) {
    console.error('Admin Change Role Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Reset Password
exports.resetEmployeePassword = async (req, res) => {
  try {
    // Generate random password
    const tempPassword = Math.random().toString(36).slice(-8);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(tempPassword, salt);

    await User.updatePassword(req.params.id, hashedPassword);

    // Fetch email to send
    const user = await User.findById(req.params.id);

    // Ideally send email
    // await sendPasswordResetEmail(user.email, tempPassword);

    res.json({ success: true, message: 'Password reset successfully', tempPassword });
  } catch (error) {
    console.error('Admin Reset Password Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
