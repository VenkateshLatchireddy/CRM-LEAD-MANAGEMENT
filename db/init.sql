CREATE DATABASE IF NOT EXISTS crm;
USE crm;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password_hash VARCHAR(255),
  role ENUM('admin','manager','sales_rep') DEFAULT 'sales_rep',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150),
  company VARCHAR(150),
  email VARCHAR(150),
  phone VARCHAR(50),
  status ENUM('new','contacted','in-progress','won','lost') DEFAULT 'new',
  owner_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lead_id INT,
  user_id INT,
  type ENUM('note','call','email') DEFAULT 'note',
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- seed: one admin, one manager, one sales
INSERT INTO users (name, email, password_hash, role)
VALUES
('Admin User','admin@example.com','$2b$10$z/Kq4c6p1JX/q9B7q6D7NerQ2vOJi5QbYc5h7b8x4a5BvK1S2m3yu','admin'),
('Manager User','manager@example.com','$2b$10$z/Kq4c6p1JX/q9B7q6D7NerQ2vOJi5QbYc5h7b8x4a5BvK1S2m3yu','manager'),
('Sales User','sales@example.com','$2b$10$z/Kq4c6p1JX/q9B7q6D7q6D7NerQ2vOJi5QbYc5h7b8x4a5BvK1S2m3yu','sales_rep');

-- Note: password hash above is bcrypt for "password" (example)
