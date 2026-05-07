const db = require('../config/db');

// === GET /api/users/me ===
exports.getMe = async (req, res) => {
  try {
    // حالياً بنجيب user_id من الـ localStorage (أو من التوكين لو بدك JWT)
    const userId = req.user?.id || req.query.user_id; 

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const [rows] = await db.query(
      "SELECT user_id, full_name, email, phone, address, role FROM users WHERE user_id = ?",
      [userId]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ getMe error:", err);
    res.status(500).json({ error: "Failed to load profile" });
  }
};

// === PUT /api/users/me ===
exports.updateMe = async (req, res) => {
  try {
    const userId = req.user?.id || req.query.user_id;
    if (!userId) return res.status(400).json({ error: "User ID is required" });

    const { full_name, phone, address } = req.body;

    const [r] = await db.query(
      "UPDATE users SET full_name=?, phone=?, address=? WHERE user_id=?",
      [full_name, phone, address, userId]
    );

    if (!r.affectedRows) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ message: "Profile updated successfully" });
  } catch (err) {
    console.error("❌ updateMe error:", err);
    res.status(500).json({ error: "Failed to update profile" });
  }
};

// باقي CRUD
exports.getUsers = async (_req, res) => {
  try {
    const [rows] = await db.query("SELECT user_id, full_name, email, role FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users WHERE user_id=?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "User not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  res.status(501).json({ error: "Not implemented" });
};

exports.updateUser = async (req, res) => {
  res.status(501).json({ error: "Not implemented" });
};

exports.deleteUser = async (req, res) => {
  res.status(501).json({ error: "Not implemented" });
};

exports.getUserRequests = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM requests WHERE user_id=?", [req.params.id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
