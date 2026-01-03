const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../model/User');
const { sendVerificationEmail } = require('../utils/email');
require('dotenv').config();

exports.register = async (req, res) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { employeeId, email, password, role } = req.body;

    // Check if user exists (by email or employeeId)
    const existingEmail = await User.findByEmail(email);
    if (existingEmail) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }
    const existingId = await User.findByEmployeeId(employeeId);
    if (existingId) {
      return res.status(409).json({ success: false, message: 'Employee ID already registered' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user with email already verified
    const userId = await User.create({
      employee_id: employeeId,
      email,
      password: hashedPassword,
      role,
      is_email_verified: true, // Auto-verify email
      first_name: firstName,
      last_name: lastName,
      phone,
      address,
      department,
      designation
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully. You can now login.'
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ success: false, message: 'Server error during registration' });
  }
};

exports.verifyEmail = async (req, res) => {
  const { token } = req.params;

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.is_email_verified) {
      return res.status(400).json({ success: false, message: 'Email already verified' });
    }

    // Update status
    await User.updateStatus(user.email, true);

    res.status(200).json({ success: true, message: 'Email verified successfully. You can now login.' });

  } catch (error) {
    console.error('Verification error:', error);
    if (error.name === 'TokenExpiredError') {
      return res.status(400).json({ success: false, message: 'Link expired. Please request a new one.' });
    }
    res.status(400).json({ success: false, message: 'Invalid token' });
  }
};

exports.login = async (req, res) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { email, password } = req.body;

    // Check user from database (single source of truth)
    const user = await User.findByEmail(email);
    if (!user) {
      // Rate-safe generic error
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Email verification check disabled
    // if (!user.is_email_verified) {
    //   return res.status(403).json({ success: false, message: 'Please verify your email before logging in.' });
    // }

    if (user.status !== 'ACTIVE') {
      return res.status(403).json({ success: false, message: 'Account is inactive. Contact admin.' });
    }

    // Check Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Generate Token
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user.id,
        employeeId: user.employee_id,
        email: user.email,
        role: user.role,
        // Assuming these fields exist on the user object retrieved from the database
        // and are desired in the login response.
        // If they are not on the user object, they will be undefined.
        firstName: user.first_name, // Assuming 'first_name' in DB
        lastName: user.last_name,   // Assuming 'last_name' in DB
        phone: user.phone,
        address: user.address,
        department: user.department,
        designation: user.designation
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};
