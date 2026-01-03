const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });

    console.log('Connected to MySQL server.');

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    await connection.changeUser({ database: process.env.DB_NAME });

    // Users Table
    const createUsersTableSQL = `
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                employee_id VARCHAR(50) NOT NULL UNIQUE,
                email VARCHAR(100) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                role ENUM('EMPLOYEE', 'HR', 'ADMIN') NOT NULL DEFAULT 'EMPLOYEE',
                is_email_verified BOOLEAN DEFAULT FALSE,
                status ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
    await connection.query(createUsersTableSQL);

    // Add columns if they don't exist (Quick and dirty migration)
    const columnsToAdd = [
      "ADD COLUMN IF NOT EXISTS first_name VARCHAR(100)",
      "ADD COLUMN IF NOT EXISTS last_name VARCHAR(100)",
      "ADD COLUMN IF NOT EXISTS phone VARCHAR(15)",
      "ADD COLUMN IF NOT EXISTS address TEXT",
      "ADD COLUMN IF NOT EXISTS department VARCHAR(100)",
      "ADD COLUMN IF NOT EXISTS designation VARCHAR(100)",
      "ADD COLUMN IF NOT EXISTS date_of_joining DATE",
      "ADD COLUMN IF NOT EXISTS salary DECIMAL(10,2)",
      "ADD COLUMN IF NOT EXISTS profile_picture VARCHAR(255)",
      "ADD COLUMN IF NOT EXISTS documents TEXT",
      "ADD COLUMN IF NOT EXISTS basic_salary DECIMAL(10,2)",
      "ADD COLUMN IF NOT EXISTS allowances DECIMAL(10,2)",
      "ADD COLUMN IF NOT EXISTS deductions DECIMAL(10,2)"
    ];

    for (const col of columnsToAdd) {
      try {
        await connection.query(`ALTER TABLE users ${col.replace('IF NOT EXISTS', '')}`);
      } catch (e) {
        if (e.code !== 'ER_DUP_FIELDNAME') { }
      }
    }
    console.log('Users table ensured.');

    // Attendance Table
    const createAttendanceSQL = `
            CREATE TABLE IF NOT EXISTS attendance (
                id INT AUTO_INCREMENT PRIMARY KEY,
                employee_id INT NOT NULL,
                date DATE NOT NULL,
                check_in TIME,
                check_out TIME,
                status ENUM('PRESENT', 'ABSENT', 'HALF_DAY', 'LEAVE') DEFAULT 'ABSENT',
                modified_by INT,
                modification_reason TEXT,
                modified_at TIMESTAMP,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (employee_id) REFERENCES users(id) ON DELETE CASCADE,
                UNIQUE KEY unique_attendance (employee_id, date)
            );
        `;
    await connection.query(createAttendanceSQL);
    console.log('Attendance table ensured.');

    // Leave Types Table
    const createLeaveTypesSQL = `
            CREATE TABLE IF NOT EXISTS leave_types (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(50) NOT NULL UNIQUE,
                description TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
    await connection.query(createLeaveTypesSQL);

    // Leave Balances Table
    const createLeaveBalancesSQL = `
            CREATE TABLE IF NOT EXISTS leave_balances (
                id INT AUTO_INCREMENT PRIMARY KEY,
                employee_id INT NOT NULL,
                leave_type_id INT NOT NULL,
                year INT NOT NULL,
                balance INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (employee_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (leave_type_id) REFERENCES leave_types(id) ON DELETE CASCADE,
                UNIQUE KEY unique_balance (employee_id, leave_type_id, year)
            );
        `;
    await connection.query(createLeaveBalancesSQL);
    console.log('Leave Policy tables ensured.');

    // Leaves Table
    const createLeavesSQL = `
            CREATE TABLE IF NOT EXISTS leaves (
                id INT AUTO_INCREMENT PRIMARY KEY,
                employee_id INT NOT NULL,
                leave_type ENUM('PAID', 'SICK', 'UNPAID') NOT NULL,
                start_date DATE NOT NULL,
                end_date DATE NOT NULL,
                reason TEXT,
                status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
                admin_comment TEXT,
                approved_by INT,
                approved_at TIMESTAMP,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (employee_id) REFERENCES users(id) ON DELETE CASCADE
            );
        `;
    await connection.query(createLeavesSQL);
    console.log('Leaves table ensured.');

    // Payroll Table
    const createPayrollSQL = `
            CREATE TABLE IF NOT EXISTS payroll (
                id INT AUTO_INCREMENT PRIMARY KEY,
                employee_id INT NOT NULL,
                basic_salary DECIMAL(10,2),
                allowances DECIMAL(10,2),
                deductions DECIMAL(10,2),
                net_salary DECIMAL(10,2),
                month VARCHAR(20) NOT NULL,
                year INT NOT NULL,
                created_by INT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (employee_id) REFERENCES users(id) ON DELETE CASCADE,
                UNIQUE KEY unique_payroll (employee_id, month, year)
            );
        `;
    await connection.query(createPayrollSQL);
    console.log('Payroll table ensured.');

    // Alter tables to add new columns if missing (Migration logic)
    try {
      await connection.query("ALTER TABLE attendance ADD COLUMN IF NOT EXISTS modified_by INT");
      await connection.query("ALTER TABLE attendance ADD COLUMN IF NOT EXISTS modification_reason TEXT");
      await connection.query("ALTER TABLE attendance ADD COLUMN IF NOT EXISTS modified_at TIMESTAMP");

      await connection.query("ALTER TABLE leaves ADD COLUMN IF NOT EXISTS approved_by INT");
      await connection.query("ALTER TABLE leaves ADD COLUMN IF NOT EXISTS approved_at TIMESTAMP");

      await connection.query("ALTER TABLE payroll ADD COLUMN IF NOT EXISTS created_by INT");
    } catch (e) { console.log('Alter columns warning (safe to ignore if columns exist):', e.message); }

    await connection.end();
    console.log('Setup complete.');
    process.exit(0);

  } catch (error) {
    console.error('Setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();
