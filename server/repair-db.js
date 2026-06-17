require('dotenv').config();

const mysql = require('mysql2/promise');
const fs = require('fs');

const repairDatabase = async () => {
  let connection;
  try {
    console.log('🔧 Repairing database schema...');

    connection = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });

    console.log('✓ Connected to MySQL server');

    await connection.query(`CREATE DATABASE IF NOT EXISTS \\`${process.env.DB_NAME || 'blood_bank'}\\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    await connection.query(`USE \\`${process.env.DB_NAME || 'blood_bank'}\\``);

    const tablesToDrop = [
      'requests',
      'inventory',
      'donors',
      'users',
      'blood_requests',
      'blood_inventory',
    ];

    for (const table of tablesToDrop) {
      await connection.query(`DROP TABLE IF EXISTS \\`${table}\\``);
    }

    const initSQL = fs.readFileSync('./database/init.sql', 'utf8');
    const statements = initSQL
      .split(';')
      .map((stmt) => stmt.trim())
      .filter((stmt) => stmt.length > 0);

    for (const statement of statements) {
      await connection.query(statement);
    }

    console.log('✓ Database schema repaired and initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Database repair failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

repairDatabase();
