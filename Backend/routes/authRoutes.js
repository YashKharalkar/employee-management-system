const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');
// If we were hashing passwords, we would require 'bcryptjs' here too!

// Registration/Login route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    // 1. Check if the user exists in MySQL
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ error: 'User not found' });
    }

    const user = users[0];

    // 2. Check if the password matches 
    // (Note: In a real/finished app, you use bcrypt.compare here)
    if (password !== user.password) {
      return res.status(401).json({ error: 'Incorrect password' });
    }

    // 3. Generate a secure token so the frontend remembers who is logged in
    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.fullName }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1d' } // Token expires in 1 day
    );

    // 4. Send the token back to the frontend
    res.json({ message: 'Login successful', token, role: user.role });

  } catch (error) {
    console.log("LOGIN ERROR: ", error); // Add this line!
    res.status(500).json({ error: 'Server error during login' });
  }
});

module.exports = router;
