const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors({ origin: '*', credentials: true }));

// 🛠️ إعدادات السيشن والـ Passport
app.use(session({
  secret: process.env.SESSION_SECRET || 'supersecret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// ✅ اختبار API
app.get('/', (_req, res) => res.send('🚑 Ambulance API is running'));

// ✅ Routes
app.use('/api/users', require('./src/routes/userRoutes'));
app.use('/api/hospitals', require('./src/routes/hospitalRoutes'));
app.use('/api/ambulances', require('./src/routes/ambulanceRoutes'));
app.use('/api/requests', require('./src/routes/requestRoutes'));
app.use('/api/logs', require('./src/routes/logRoutes'));
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/oauth', require('./src/routes/oauthRoutes'));
app.use('/api', require('./src/routes/ridesRoutes')); // هنا ممكن تعدله حسب الحاجة

// 404 handler
app.use((req, res) => 
  res.status(404).json({ error: 'Not Found', path: req.originalUrl })
);

const PORT = process.env.PORT || 5000;

// ✅ اختبار اتصال قاعدة البيانات
const pool = require("./src/config/db");
async function testDB() {
  try {
    const [rows] = await pool.query("SELECT NOW() AS now");
    console.log("✅ Database connected! Time:", rows[0].now);
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
  }
}
testDB();

// 🚀 تشغيل السيرفر
app.listen(PORT, () => 
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
