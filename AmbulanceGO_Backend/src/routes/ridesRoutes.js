const express = require('express');
const router = express.Router();
const db = require('../config/db');

// ✅ إضافة رحلة جديدة (Pending)
router.post('/rides', async (req, res) => {
  const { user_id, from_address, to_address } = req.body;

  if (!user_id || !from_address || !to_address) {
    return res.status(400).json({ error: "user_id, from_address, and to_address are required" });
  }

  try {
    const [result] = await db.query(
      `INSERT INTO rides (user_id, from_address, to_address, status, created_at)
       VALUES (?, ?, ?, 'Pending', NOW())`,
      [user_id, from_address, to_address]
    );

    res.json({ 
      success: true,
      message: "Ride request created successfully",
      ride_id: result.insertId,
      status: "Pending"
    });
  } catch (err) {
    console.error("❌ Error creating ride:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ جلب كل الرحلات لمستخدم
router.get('/rides/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const [rows] = await db.query(
      `SELECT ride_id, user_id, from_address, to_address, status, created_at
       FROM rides
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching rides:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ تحديث حالة الرحلة → Complete
router.put('/rides/:rideId/complete', async (req, res) => {
  const { rideId } = req.params;

  try {
    const [result] = await db.query(
      `UPDATE rides SET status='Complete' WHERE ride_id=?`,
      [rideId]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ error: "Ride not found" });
    }

    res.json({ success: true, message: "Ride marked as Complete ✅" });
  } catch (err) {
    console.error("❌ Error updating ride:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;
