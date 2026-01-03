const db = require('../config/db');

exports.getAttendanceReport = async (req, res) => {
  try {
    const sql = `
            SELECT 
                status, 
                COUNT(*) as count 
            FROM attendance 
            WHERE MONTH(date) = MONTH(CURRENT_DATE()) AND YEAR(date) = YEAR(CURRENT_DATE())
            GROUP BY status
        `;
    const [rows] = await db.execute(sql);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Attendance Report Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getLeaveReport = async (req, res) => {
  try {
    const sql = `
            SELECT 
                leave_type, 
                status, 
                COUNT(*) as count 
            FROM leaves 
            GROUP BY leave_type, status
        `;
    const [rows] = await db.execute(sql);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Leave Report Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getPayrollReport = async (req, res) => {
  try {
    const sql = `
            SELECT 
                month, 
                year, 
                SUM(net_salary) as total_payout 
            FROM payroll 
            GROUP BY year, month 
            ORDER BY year DESC, month DESC 
            LIMIT 12
        `;
    const [rows] = await db.execute(sql);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Payroll Report Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
