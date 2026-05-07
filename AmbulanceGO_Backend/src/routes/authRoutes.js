const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
require('dotenv').config();


// === دالة لتوليد التوكين ===
const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET || 'secretkey', {
    expiresIn: process.env.JWT_EXPIRES || '1h'
  });


// ========== Register ==========
router.post('/register', async (req, res) => {
  const { full_name, email, phone, password, role } = req.body;

  try {
    const [exists] = await db.query('SELECT user_id FROM users WHERE email=?', [email]);
    if (exists.length) return res.status(400).json({ error: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);

    const [r] = await db.query(
      'INSERT INTO users (full_name, email, phone, password, role) VALUES (?,?,?,?,?)',
      [full_name, email, phone, hashed, role || 'patient']
    );

    const token = signToken({ id: r.insertId, role: role || 'patient' });

    res.json({ message: 'Registered', token, user_id: r.insertId });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// ========== Login ==========
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email=?', [email]);
    if (!rows.length) return res.status(400).json({ error: 'User not found' });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });

    const token = signToken({ id: user.user_id, role: user.role });

    res.json({
      message: 'Login successful',
      token,
      user: {
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        role: user.role
      }
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// ========== Forgot Password ==========
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, error: 'Email is required' });

  try {
    const [rows] = await db.query("SELECT * FROM users WHERE email=?", [email]);
    if (!rows.length) {
      return res.status(404).json({ success: false, error: "No user with this email" });
    }

    // ✅ إعداد SMTP باستخدام Gmail (App Password)
    let transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // لازم false مع 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

    const resetLink = `http://localhost:5500/reset-password.html?email=${encodeURIComponent(email)}`;
    const mailOptions = {
      from: `"Ambulance GO 🚑" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Password Reset Request",
      html: `
        <h2>Ambulance GO</h2>
        <p>We received a request to reset your password.</p>
        <p>If this was you, click the button below:</p>
        <a href="${resetLink}" 
           style="display:inline-block;padding:10px 18px;background:#ff4d4d;color:#fff;
           border-radius:6px;text-decoration:none">Reset Password</a>
        <br/><br/>
        <small>If this wasn't you, please ignore this email.</small>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: `Reset email sent to ${email}` });
  } catch (err) {
    console.error("❌ Error in forgot-password:", err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});


// ========== Reset Password ==========
router.post('/reset-password', async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const hashed = await bcrypt.hash(newPassword, 10);

    const [r] = await db.query('UPDATE users SET password=? WHERE email=?', [hashed, email]);
    if (!r.affectedRows) return res.status(404).json({ error: 'Email not found' });

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


module.exports = router;
