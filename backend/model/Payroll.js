const db = require('../config/db');

class Payroll {
  static async create(data) {
    const { employee_id, basic_salary, allowances, deductions, net_salary, month, year } = data;
    const sql = `
            INSERT INTO payroll (employee_id, basic_salary, allowances, deductions, net_salary, month, year)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
    const [result] = await db.execute(sql, [
      employee_id, basic_salary, allowances, deductions, net_salary, month, year
    ]);
    return result.insertId;
  }

  static async findByUser(employeeId) {
    const sql = 'SELECT * FROM payroll WHERE employee_id = ? ORDER BY year DESC, month DESC';
    const [rows] = await db.execute(sql, [employeeId]);
    return rows;
  }

  static async findAll(filters) {
    let sql = `
            SELECT p.*, u.first_name, u.last_name, u.email, u.employee_id as emp_code
            FROM payroll p
            JOIN users u ON p.employee_id = u.id
        `;

    const params = [];
    const whereClauses = [];

    if (filters.month) {
      whereClauses.push('p.month = ?');
      params.push(filters.month);
    }
    if (filters.year) {
      whereClauses.push('p.year = ?');
      params.push(filters.year);
    }
    if (filters.employeeId) {
      whereClauses.push('p.employee_id = ?');
      params.push(filters.employeeId);
    }

    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }

    sql += ' ORDER BY p.year DESC, p.month DESC';

    const [rows] = await db.execute(sql, params);
    return rows;
  }

  static async checkExists(employeeId, month, year) {
    const sql = 'SELECT id FROM payroll WHERE employee_id = ? AND month = ? AND year = ?';
    const [rows] = await db.execute(sql, [employeeId, month, year]);
    return rows.length > 0;
  }
}

module.exports = Payroll;
