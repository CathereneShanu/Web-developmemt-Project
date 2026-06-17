require('dotenv').config();

const bcrypt = require('bcryptjs');
const pool = require('./config/db');

const fixAdminPassword = async () => {
  try {
    console.log('🔧 Fixing admin password...');

    // Hash the correct password
    const hashedPassword = await bcrypt.hash('admin123', 10);
    console.log('✓ Password hashed');

    // Update the admin user with correct password
    const query = `
      UPDATE users 
      SET password = ? 
      WHERE email = 'admin@bloodbank.com'
    `;

    const [result] = await pool.execute(query, [hashedPassword]);

    if (result.affectedRows > 0) {
      console.log('✓ Admin password updated successfully!');
      console.log('  Email: admin@bloodbank.com');
      console.log('  Password: admin123');
    } else {
      console.log('✗ Admin user not found');
    }

    process.exit(0);
  } catch (error) {
    console.error('✗ Fix failed:', error.message);
    process.exit(1);
  }
};

fixAdminPassword();
