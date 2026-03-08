CREATE DATABASE IF NOT EXISTS employee_db;

USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(50) NOT NULL,
  lastName VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  department VARCHAR(50),
  position VARCHAR(50),
  salary DECIMAL(10, 2),
  joinDate DATE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO employees (firstName, lastName, email, phone, department, position, salary, joinDate) VALUES
('John', 'Doe', 'john.doe@company.com', '555-0101', 'IT', 'Software Engineer', 75000.00, '2023-01-15'),
('Jane', 'Smith', 'jane.smith@company.com', '555-0102', 'HR', 'HR Manager', 65000.00, '2022-06-20'),
('Mike', 'Johnson', 'mike.johnson@company.com', '555-0103', 'Sales', 'Sales Representative', 55000.00, '2023-03-10'),
('Sarah', 'Williams', 'sarah.williams@company.com', '555-0104', 'Marketing', 'Marketing Specialist', 60000.00, '2022-11-05'),
('David', 'Brown', 'david.brown@company.com', '555-0105', 'IT', 'DevOps Engineer', 80000.00, '2023-02-28');
