const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Route 1: Get ALL employees
router.get('/', async (req, res) => {
  try {
    // We select employees, including the password and department name per the new requirements
    const [employees] = await db.query(
      'SELECT u.id, u.fullName, u.email, u.role, u.departmentId, u.joinDate, u.password, d.name AS departmentName FROM users u LEFT JOIN departments d ON u.departmentId = d.id WHERE u.role = "employee"'
    );
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

// Route 2: Add a NEW employee
router.post('/add', async (req, res) => {
  const { fullName, email, password, departmentId } = req.body;
  
  try {
    // In a real app we would hash the password here first!
    await db.query(
      'INSERT INTO users (fullName, email, password, role, departmentId, joinDate) VALUES (?, ?, ?, ?, ?, CURDATE())',
      [fullName, email, password, 'employee', departmentId || null]
    );
    res.json({ message: 'Employee added successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add employee' });
  }
});
// --- Add these right above module.exports = router; ---

// Route 3: Get ALL Departments
router.get('/departments', async (req, res) => {
  try {
    const [departments] = await db.query('SELECT * FROM departments');
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
});

// Route 4: Add a NEW Department
router.post('/departments', async (req, res) => {
  const { name } = req.body;
  
  try {
    await db.query('INSERT INTO departments (name) VALUES (?)', [name]);
    res.json({ message: 'Department added successfully!' });
  } catch (error) {
    // Error code 1062 means "Duplicate entry" (you tried to add a department that already exists)
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Department already exists!' });
    }
    res.status(500).json({ message: 'Failed to add department' });
  }
});

module.exports = router;
