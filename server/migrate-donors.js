require('dotenv').config();
const mysql = require('mysql2/promise');

(async () => {
  let conn;
  try {
    conn = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'blood_bank',
    });

    console.log('Connected to DB');

    // Check if mobile_number already exists
    const [cols] = await conn.query("SHOW COLUMNS FROM donors LIKE 'mobile_number'");
    if (cols.length > 0) {
      console.log('Column `mobile_number` already exists — nothing to migrate.');
      process.exit(0);
    }

    console.log('Creating temporary table `donors_new` with expected schema...');
    await conn.query(`
      CREATE TABLE IF NOT EXISTS donors_new (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(150) NOT NULL,
        age INT NOT NULL,
        gender ENUM('Male','Female','Other') NOT NULL,
        blood_group ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
        mobile_number VARCHAR(20) NOT NULL,
        email VARCHAR(150) NOT NULL,
        address VARCHAR(255) NOT NULL,
        last_donation_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    console.log('Copying data from legacy `donors` into `donors_new`...');
    await conn.query(`
      INSERT INTO donors_new (id, full_name, age, gender, blood_group, mobile_number, email, address, last_donation_date, created_at)
      SELECT
        donor_id,
        full_name,
        age,
        CASE WHEN gender IN ('Male','Female','Other') THEN gender ELSE 'Other' END,
        CASE WHEN blood_group IN ('A+','A-','B+','B-','AB+','AB-','O+','O-') THEN blood_group ELSE 'A+' END,
        COALESCE(phone, ''),
        COALESCE(email, ''),
        COALESCE(address, ''),
        last_donation_date,
        NOW()
      FROM donors;
    `);

    console.log('Dropping old `donors` table...');
    await conn.query('DROP TABLE donors');

    console.log('Renaming `donors_new` to `donors`...');
    await conn.query('RENAME TABLE donors_new TO donors');

    // Fix AUTO_INCREMENT to be max(id)+1
    const [rows] = await conn.query('SELECT MAX(id) AS maxId FROM donors');
    const next = (rows[0].maxId || 0) + 1;
    await conn.query(`ALTER TABLE donors AUTO_INCREMENT = ${next}`);

    console.log('Migration completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exit(1);
  } finally {
    if (conn) await conn.end();
  }
})();
