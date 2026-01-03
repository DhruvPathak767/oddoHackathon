const db = require('../config/db');

class LeaveType {
  static async create(name, description) {
    const sql = 'INSERT INTO leave_types (name, description) VALUES (?, ?)';
    const [result] = await db.execute(sql, [name, description]);
    return result.insertId;
  }

  static async findAll() {
    const sql = 'SELECT * FROM leave_types ORDER BY created_at DESC';
    const [rows] = await db.execute(sql);
    return rows;
  }
}

module.exports = LeaveType;
