const bcrypt = require('bcrypt');
const db = require('./config/db');

/**
 * Admin User Seed Script
 * Creates admin@test.com user with password: admin@17
 * Run this once to ensure admin user exists in database
 */

async function seedAdminUser() {
  try {
    console.log('🔍 Checking if admin user exists...');

    // Check if admin already exists
    const [existingUsers] = await db.execute(
      'SELECT id, email FROM users WHERE email = ?',
      ['admin@test.com']
    );

    if (existingUsers.length > 0) {
      console.log('✅ Admin user already exists:', existingUsers[0]);
      console.log('   If you need to reset password, delete this user first and run script again.');
      return;
    }

    console.log('📝 Creating admin user...');

    // Hash the password: admin@17
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin@17', salt);

    // Insert admin user
    const [result] = await db.execute(
      `INSERT INTO users (
        employee_id, 
        email, 
        password, 
        role, 
        first_name, 
        last_name, 
        phone, 
        address, 
        department, 
        designation, 
        status, 
        is_email_verified
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'ADMIN001',
        'admin@test.com',
        hashedPassword,
        'ADMIN',
        'Admin',
        'User',
        '+1234567890',
        'Company Headquarters',
        'Administration',
        'System Administrator',
        'ACTIVE',
        1 // email verified
      ]
    );

    console.log('✅ Admin user created successfully!');
    console.log('   User ID:', result.insertId);
    console.log('   Email: admin@test.com');
    console.log('   Password: admin@17');
    console.log('   Role: ADMIN');
    console.log('');
    console.log('🔐 You can now login with these credentials');

  } catch (error) {
    console.error('❌ Error seeding admin user:', error);
    throw error;
  } finally {
    await db.end();
  }
}

// Run the seed function
seedAdminUser()
  .then(() => {
    console.log('✨ Seed process completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Seed process failed:', error);
    process.exit(1);
  });
