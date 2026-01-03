const User = require('../model/User');
const { validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Create Employee (Admin/HR only) - essentially fully registering a user with details
exports.createEmployee = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const {
      employeeId, email, password, role,
      firstName, lastName, phone, address,
      department, designation, dateOfJoining, salary,
      documents, basicSalary, allowances, deductions
    } = req.body;

    // Check if exists
    const existingEmail = await User.findByEmail(email);
    if (existingEmail) return res.status(409).json({ success: false, message: 'Email already registered' });

    const existingId = await User.findByEmployeeId(employeeId);
    if (existingId) return res.status(409).json({ success: false, message: 'Employee ID already registered' });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUserId = await User.create({
      employee_id: employeeId,
      email,
      password: hashedPassword,
      role: role || 'EMPLOYEE',
      is_email_verified: false,
      first_name: firstName,
      last_name: lastName,
      phone,
      address,
      department,
      designation,
      date_of_joining: dateOfJoining,
      salary,
      profile_picture: null,
      documents: documents ? JSON.stringify(documents) : null,
      basic_salary: basicSalary,
      allowances,
      deductions
    });

    res.status(201).json({ success: true, message: 'Employee created successfully', userId: newUserId });

  } catch (error) {
    console.error('Create Employee Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get Me (Logged in user)
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    delete user.password; // Security
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Get Me Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update Me (Logged in user - restricted fields)
exports.updateMe = async (req, res) => {
  try {
    const { phone, address, profile_picture } = req.body; // Can only update these

    // Prevent other fields update
    const allowedUpdates = {};
    if (phone !== undefined) allowedUpdates.phone = phone;
    if (address !== undefined) allowedUpdates.address = address;
    if (profile_picture !== undefined) allowedUpdates.profile_picture = profile_picture;

    const success = await User.update(req.user.id, allowedUpdates);
    if (!success) return res.status(400).json({ success: false, message: 'Update failed' });

    res.json({ success: true, message: 'Profile updated successfully' });

  } catch (error) {
    console.error('Update Me Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get All Employees (Admin/HR)
exports.getAllEmployees = async (req, res) => {
  try {
    const users = await User.findAll();
    // Parse documents if JSON string? Maybe not needed for list view.
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    console.error('Get All Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get Employee By ID (Admin/HR)
exports.getEmployeeById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Employee not found' });

    delete user.password;
    // if user.documents is JSON string, parse it?
    // if (user.documents) user.documents = JSON.parse(user.documents); 

    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Get By ID Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update Employee (Admin/HR - Full Access)
exports.updateEmployee = async (req, res) => {
  try {
    const updates = req.body;

    // Exclude immutable/sensitive
    delete updates.id;
    delete updates.password;
    delete updates.employee_id;
    delete updates.email;

    if (updates.documents) {
      updates.documents = JSON.stringify(updates.documents);
    }

    const success = await User.update(req.params.id, updates);
    if (!success) return res.status(400).json({ success: false, message: 'Update failed or no changes' });

    res.json({ success: true, message: 'Employee updated successfully' });
  } catch (error) {
    console.error('Update Employee Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
