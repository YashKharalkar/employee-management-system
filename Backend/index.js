require('dotenv').config();
const express = require('express');
const cors = require('cors');
// Import our database configuration at the top of the file:
// Make sure this line is near the very top of index.js, right under const cors = require('cors');
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Add this line right below it:
app.use('/api/auth', require('./routes/authRoutes'));


app.get('/api/health', (req, res) => {
    res.json({ message: 'API is running successfully!' });
});

// Route for getting total numbers for the Dashboard
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    // We run 3 super-fast queries to count the rows in our tables
    const [[{totalEmp}]] = await db.query("SELECT COUNT(*) AS totalEmp FROM users WHERE role = 'employee'");
    const [[{totalDept}]] = await db.query("SELECT COUNT(*) AS totalDept FROM departments");
    
    // We check how many leaves exist (Even if the table is empty right now, it won't crash)
    const [[{pendingLeaves}]] = await db.query("SELECT COUNT(*) AS pendingLeaves FROM leaves WHERE status = 'Pending'");
    
    // Send it back as one neat object
    res.json({ employees: totalEmp, departments: totalDept, pendingLeaves });
  } catch (err) {
    res.status(500).json({ error: 'Stats error' });
  }
});

// Add this right below your /api/health route:
app.get('/api/setup-db', async (req, res) => {
  try {
    // 1. Create Departments Table
    await db.query(`
      CREATE TABLE IF NOT EXISTS departments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL UNIQUE
      );
    `);
    
    // 2. Create Users (Employees) Table
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullName VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'employee') DEFAULT 'employee',
        departmentId INT,
        salary DECIMAL(10, 2),
        joinDate DATE,
        FOREIGN KEY (departmentId) REFERENCES departments(id) ON DELETE SET NULL
      );
    `);
    // 3. Create a default Admin user so we can actually log in later
    const [admins] = await db.query(`SELECT * FROM users WHERE role = 'admin'`);
    if (admins.length === 0) {
      // (Note: In a real app we would hash this password with bcrypt before saving!)
      await db.query(`
        INSERT INTO users (fullName, email, password, role) 
        VALUES ('System Admin', 'admin@company.com', 'admin123', 'admin')
      `); 
    }
    res.json({ message: 'Database tables and Admin created successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.use('/api/employees', require('./routes/employeeRoutes'));
