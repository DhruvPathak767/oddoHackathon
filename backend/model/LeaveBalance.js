const db = require('../config/db');

class LeaveBalance {
  static async assign(employeeId, leaveTypeId, year, balance) {
    const sql = `
            INSERT INTO leave_balances (employee_id, leave_type_id, year, balance)
            VALUES (?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE balance = VALUES(balance)
        `;
    const [result] = await db.execute(sql, [employeeId, leaveTypeId, year, balance]);
    return result.affectedRows > 0;
  }

  static async findByEmployee(employeeId, year) {
    const sql = `
            SELECT lb.*, lt.name as leave_name 
            FROM leave_balances lb
            JOIN leave_types lt ON lb.leave_type_id = lt.id
            WHERE lb.employee_id = ? AND lb.year = ?
        `;
    const [rows] = await db.execute(sql, [employeeId, year]);
    return rows;
  }
}

module.exports = LeaveBalance;
