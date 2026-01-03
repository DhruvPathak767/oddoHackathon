const LeaveType = require('../model/LeaveType');
const LeaveBalance = require('../model/LeaveBalance');

exports.createLeaveType = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Name is required' });

    await LeaveType.create(name, description);
    res.status(201).json({ success: true, message: 'Leave type created' });
  } catch (error) {
    console.error('Create Leave Type Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getLeaveTypes = async (req, res) => {
  try {
    const types = await LeaveType.findAll();
    res.json({ success: true, data: types });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.assignLeaveBalance = async (req, res) => {
  try {
    const { employeeId, leaveTypeId, year, balance } = req.body;
    await LeaveBalance.assign(employeeId, leaveTypeId, year, balance);
    res.json({ success: true, message: 'Leave balance assigned' });
  } catch (error) {
    console.error('Assign Balance Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getEmployeeBalance = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const year = req.query.year || new Date().getFullYear();
    const balances = await LeaveBalance.findByEmployee(employeeId, year);
    res.json({ success: true, data: balances });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get all leaves with optional filtering
exports.getLeaves = async (req, res) => {
  try {
    const { status } = req.query;
    const leaves = await require('../model/Leave').findAll({ status });
    res.json({ success: true, data: leaves });
  } catch (error) {
    console.error('Get Leaves Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
