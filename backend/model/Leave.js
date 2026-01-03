const db = require('../config/db');

class Leave {
  static async create(data) {
    const { employee_id, leave_type, start_date, end_date, reason } = data;
    const sql = `
            INSERT INTO leaves (employee_id, leave_type, start_date, end_date, reason)
            VALUES (?, ?, ?, ?, ?)
        `;
    const [result] = await db.execute(sql, [employee_id, leave_type, start_date, end_date, reason]);
    return result.insertId;
  }

  static async findByUser(employeeId) {
    const sql = 'SELECT * FROM leaves WHERE employee_id = ? ORDER BY created_at DESC';
    const [rows] = await db.execute(sql, [employeeId]);
    return rows;
  }

  static async findAll(filters) {
    let sql = `
            SELECT l.*, u.first_name, u.last_name, u.email, u.employee_id as emp_code
            FROM leaves l
            JOIN users u ON l.employee_id = u.id
        `;

    const params = [];
    if (filters.status) {
      sql += ' WHERE l.status = ?';
      params.push(filters.status);
    }

    sql += ' ORDER BY l.created_at DESC';

    const [rows] = await db.execute(sql, params);
    return rows;
  }

  static async findById(id) {
    const sql = `
            SELECT l.*, u.email, u.first_name 
            FROM leaves l
            JOIN users u ON l.employee_id = u.id
            WHERE l.id = ?
        `;
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }

  static async updateStatus(id, status, comment) {
    const sql = 'UPDATE leaves SET status = ?, admin_comment = ? WHERE id = ?';
    const [result] = await db.execute(sql, [status, comment, id]);
    return result.affectedRows > 0;
  }
}

module.exports = Leave;
