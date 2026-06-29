-- BloodBridge Database Schema
-- Run: mysql -u root -p < schema.sql

CREATE DATABASE IF NOT EXISTS bloodbridge;
USE bloodbridge;

CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS donors (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    contact VARCHAR(20) NOT NULL,
    bloodGroup VARCHAR(10) NOT NULL,
    city VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO donors (name, email, contact, bloodGroup, city) VALUES
('Rahul Sharma', 'rahul@gmail.com', '9876543210', 'A+', 'Delhi'),
('Priya Patel', 'priya@gmail.com', '9876543211', 'A+', 'Delhi'),
('Amit Kumar', 'amit@gmail.com', '9876543212', 'B+', 'Mumbai'),
('Sneha Reddy', 'sneha@gmail.com', '9876543213', 'O+', 'Bangalore'),
('Vikram Singh', 'vikram@gmail.com', '9876543214', 'AB+', 'Delhi'),
('Ananya Das', 'ananya@gmail.com', '9876543215', 'O-', 'Mumbai'),
('Rohan Mehta', 'rohan@gmail.com', '9876543216', 'A-', 'Bangalore'),
('Kavya Nair', 'kavya@gmail.com', '9876543217', 'B-', 'Delhi');
