require('dotenv').config();

const bcrypt = require('bcryptjs');
const pool = require('./config/db');

const seedAdminUser = async () => {
  try {
    console.log('🌱 Starting seed process...');

    // Hash the password
    const hashedPassword = await bcrypt.hash('admin123', 10);
    console.log('✓ Password hashed successfully');

    // Insert admin user
    const query = `
      INSERT IGNORE INTO users (name, email, password, role)
      VALUES ('Admin User', 'admin@bloodbank.com', ?, 'admin')
    `;

    const [result] = await pool.execute(query, [hashedPassword]);

    if (result.affectedRows > 0) {
      console.log('✓ Admin user created successfully!');
      console.log('  Email: admin@bloodbank.com');
      console.log('  Password: admin123');
    } else {
      console.log('ℹ Admin user already exists');
    }

    console.log('✓ Seed process completed!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Seed failed:', error);
    process.exit(1);
  }
};

seedAdminUser();
