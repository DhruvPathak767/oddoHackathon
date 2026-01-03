const db = require('../config/db');

class User {
  static async create(userData) {
    const {
      employee_id, email, password, role, is_email_verified,
      first_name, last_name, phone, address,
      department, designation, date_of_joining, salary, profile_picture,
      documents, basic_salary, allowances, deductions
    } = userData;

    const sql = `
            INSERT INTO users (
                employee_id, email, password, role, is_email_verified,
                first_name, last_name, phone, address,
                department, designation, date_of_joining, salary, profile_picture,
                documents, basic_salary, allowances, deductions
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

    const [result] = await db.execute(sql, [
      employee_id, email, password, role, is_email_verified,
      first_name || null, last_name || null, phone || null, address || null,
      department || null, designation || null, date_of_joining || null, salary || 0, profile_picture || null,
      documents || null, basic_salary || 0, allowances || 0, deductions || 0
    ]);
    return result.insertId;
  }

  static async findByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.execute(sql, [email]);
    return rows[0];
  }

  static async findByEmployeeId(employeeId) {
    const sql = 'SELECT * FROM users WHERE employee_id = ?';
    const [rows] = await db.execute(sql, [employeeId]);
    return rows[0];
  }

  static async findById(id) {
    const sql = 'SELECT * FROM users WHERE id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  }

  static async findAll() { // Legacy support
    const sql = 'SELECT id, employee_id, email, role, status, is_email_verified, first_name, last_name, department, designation FROM users';
    const [rows] = await db.execute(sql);
    return rows;
  }

  // New: Admin Search with Pagination
  static async findWithFilters({ search, department, status, role, limit, offset }) {
    let sql = `
            SELECT id, employee_id, email, role, status, 
                   first_name, last_name, department, designation, 
                   date_of_joining, salary 
            FROM users 
            WHERE 1=1
        `;
    const params = [];

    if (search) {
      sql += ` AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ? OR employee_id LIKE ?)`;
      const term = `%${search}%`;
      params.push(term, term, term, term);
    }
    if (department) {
      sql += ` AND department = ?`;
      params.push(department);
    }
    if (status) {
      sql += ` AND status = ?`;
      params.push(status);
    }

    // Count Query for Pagination
    const countSql = sql.replace('SELECT id, employee_id, email, role, status, first_name, last_name, department, designation, date_of_joining, salary', 'SELECT COUNT(*) as total');
    const [countRows] = await db.execute(countSql, params);
    const total = countRows[0].total;

    // Apply Pagination
    sql += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.execute(sql, params);
    return { users: rows, total };
  }

  static async updateStatus(id, status) {
    const sql = 'UPDATE users SET status = ? WHERE id = ?';
    const [result] = await db.execute(sql, [status, id]);
    return result.affectedRows > 0;
  }

  static async updateRole(id, role) {
    const sql = 'UPDATE users SET role = ? WHERE id = ?';
    const [result] = await db.execute(sql, [role, id]);
    return result.affectedRows > 0;
  }

  static async updatePassword(id, password) {
    const sql = 'UPDATE users SET password = ? WHERE id = ?';
    const [result] = await db.execute(sql, [password, id]);
    return result.affectedRows > 0;
  }

  static async update(id, data) {
    const keys = Object.keys(data);
    if (keys.length === 0) return false;

    const setClause = keys.map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), id];

    const sql = `UPDATE users SET ${setClause} WHERE id = ?`;
    const [result] = await db.execute(sql, values);
    return result.affectedRows > 0;
  }
}

module.exports = User;
