CREATE DATABASE IF NOT EXISTS blood_bank;
USE blood_bank;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','staff') DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS donors (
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
);

CREATE TABLE IF NOT EXISTS blood_inventory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  blood_group ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
  units INT NOT NULL DEFAULT 0,
  last_updated DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blood_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_name VARCHAR(150) NOT NULL,
  hospital_name VARCHAR(150) NOT NULL,
  blood_group_required ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
  units_required INT NOT NULL,
  contact_number VARCHAR(20) NOT NULL,
  status ENUM('Pending','Approved','Rejected') DEFAULT 'Pending',
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO donors (full_name, age, gender, blood_group, mobile_number, email, address, last_donation_date)
VALUES
  ('Riya Sharma', 28, 'Female', 'A+', '9876543210', 'riya.sharma@mail.com', 'Plot 14, Green Park, Delhi', '2024-11-02'),
  ('Amit Kumar', 35, 'Male', 'B+', '9123456780', 'amit.kumar@mail.com', '12 MG Road, Mumbai', '2024-10-12'),
  ('Neha Patel', 26, 'Female', 'O-', '9988776655', 'neha.patel@mail.com', '55 Sector 5, Ahmedabad', '2024-09-18');

INSERT IGNORE INTO blood_inventory (blood_group, units, last_updated)
VALUES
  ('A+', 22, '2026-06-01'),
  ('B+', 18, '2026-06-03'),
  ('O+', 30, '2026-06-01'),
  ('AB+', 9, '2026-06-02');

INSERT IGNORE INTO blood_requests (patient_name, hospital_name, blood_group_required, units_required, contact_number, status)
VALUES
  ('Rahul Singh', 'City Hospital', 'A+', 3, '9876501234', 'Pending'),
  ('Meera Joshi', 'Lakeside Clinic', 'O-', 2, '9123409876', 'Approved'),
  ('Karan Verma', 'Care Medical', 'B+', 4, '9988001122', 'Rejected');
