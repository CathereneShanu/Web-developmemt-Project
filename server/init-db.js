require('dotenv').config();

const mysql = require('mysql2/promise');
const fs = require('fs');

const initDatabase = async () => {
  let connection;
  try {
    console.log('🔧 Initializing database...');

    // Connect to MySQL without specifying database first
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });

    console.log('✓ Connected to MySQL server');

    // Read and execute init.sql
    const initSQL = fs.readFileSync('./database/init.sql', 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = initSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0);

    for (const statement of statements) {
      await connection.query(statement);
    }

    console.log('✓ Database initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Database initialization failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

initDatabase();
