const Payroll = require('../model/Payroll');
const { validationResult } = require('express-validator');

exports.createPayroll = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

  try {
    const { employeeId, basicSalary, allowances, deductions, month, year } = req.body;

    // Check if exists
    const exists = await Payroll.checkExists(employeeId, month, year);
    if (exists) {
      return res.status(409).json({ success: false, message: 'Payroll for this month/year already exists for this employee' });
    }

    // Calculate Net
    const netSalary = parseFloat(basicSalary) + parseFloat(allowances) - parseFloat(deductions);

    const payrollId = await Payroll.create({
      employee_id: employeeId,
      basic_salary: basicSalary,
      allowances,
      deductions,
      net_salary: netSalary,
      month,
      year
    });

    res.status(201).json({ success: true, message: 'Payroll record created', payrollId });

  } catch (error) {
    console.error('Create Payroll Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getMyPayroll = async (req, res) => {
  try {
    const data = await Payroll.findByUser(req.user.id);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('My Payroll Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllPayroll = async (req, res) => {
  try {
    const filters = {
      month: req.query.month,
      year: req.query.year,
      employeeId: req.query.employeeId
    };
    const data = await Payroll.findAll(filters);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('All Payroll Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
