const db = require('../config/db');

class Attendance {
  static async checkIn(employeeId, date, time, photoUrl) {
    const sql = `
            INSERT INTO attendance (employee_id, date, check_in, status, photo_url)
            VALUES (?, ?, ?, 'PRESENT', ?)
        `;
    const [result] = await db.execute(sql, [employeeId, date, time, photoUrl || null]);
    return result.insertId;
  }

  static async checkOut(employeeId, date, time) {
    const sql = `
            UPDATE attendance 
            SET check_out = ? 
            WHERE employee_id = ? AND date = ?
        `;
    const [result] = await db.execute(sql, [time, employeeId, date]);
    return result.affectedRows > 0;
  }

  static async findToday(employeeId, date) {
    const sql = 'SELECT * FROM attendance WHERE employee_id = ? AND date = ?';
    const [rows] = await db.execute(sql, [employeeId, date]);
    return rows[0];
  }

  static async findByUser(employeeId, startDate = null, endDate = null) {
    let sql = 'SELECT * FROM attendance WHERE employee_id = ?';
    const params = [employeeId];

    if (startDate && endDate) {
      sql += ' AND date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    sql += ' ORDER BY date DESC';
    const [rows] = await db.execute(sql, params);
    return rows;
  }

  static async findAll(filters) {
    let sql = `
            SELECT a.*, u.first_name, u.last_name, u.email, u.employee_id as emp_code
            FROM attendance a
            JOIN users u ON a.employee_id = u.id
        `;

    const params = [];
    const whereClauses = [];

    if (filters.date) {
      whereClauses.push('a.date = ?');
      params.push(filters.date);
    }
    if (filters.employeeId) {
      whereClauses.push('a.employee_id = ?');
      params.push(filters.employeeId);
    }
    if (filters.status) {
      whereClauses.push('a.status = ?');
      params.push(filters.status);
    }

    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }

    sql += ' ORDER BY a.date DESC';

    const [rows] = await db.execute(sql, params);
    return rows;
  }
}

module.exports = Attendance;
