const db = require('../config/db');

exports.getDashboardSummary = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    // 1. Total Employees
    const [empRows] = await db.execute("SELECT COUNT(*) as count FROM users WHERE role = 'EMPLOYEE' AND status = 'ACTIVE'");

    // 2. Present Today
    const [presentRows] = await db.execute("SELECT COUNT(*) as count FROM attendance WHERE date = ? AND status = 'PRESENT'", [today]);

    // 3. On Leave Today
    const [leaveRows] = await db.execute("SELECT COUNT(*) as count FROM attendance WHERE date = ? AND status = 'LEAVE'", [today]);

    // 4. Pending Requests
    const [pendingRows] = await db.execute("SELECT COUNT(*) as count FROM leaves WHERE status = 'PENDING'");

    // 5. Payroll Generated (Current Month)
    const currentMonth = new Date().toLocaleString('default', { month: 'long' }); // e.g. 'October'
    // CAUTION: This depends on locale. Safe way:
    // const monthNames = ["January", "February", ...];
    const [payrollRows] = await db.execute("SELECT COUNT(*) as count FROM payroll WHERE month = ? AND year = ?", [currentMonth, new Date().getFullYear()]);

    res.json({
      success: true,
      data: {
        totalEmployees: empRows[0].count,
        presentToday: presentRows[0].count,
        onLeaveToday: leaveRows[0].count,
        pendingLeaveRequests: pendingRows[0].count,
        payrollGeneratedThisMonth: payrollRows[0].count
      }
    });
  } catch (error) {
    console.error('Dashboard Stats Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
