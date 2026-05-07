const db = require('../config/db');

// 🟢 جلب كل الطلبات
exports.getRequests = async (_req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM requests ORDER BY requested_at DESC'
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// 🟢 جلب طلب محدد بالـ ID
exports.getRequestById = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM requests WHERE request_id=?',
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Request not found' });
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// 🟢 جلب الطلبات الخاصة بمستخدم معين
exports.getUserRequests = async (req, res) => {
  try {
    const { user_id } = req.params;
    const [rows] = await db.query(
      'SELECT * FROM requests WHERE user_id=? ORDER BY requested_at DESC',
      [user_id]
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// 🟢 إنشاء طلب جديد
exports.createRequest = async (req, res) => {
  try {
    const { user_id, ambulance_id, hospital_id, pickup_location, drop_location, status } = req.body;

    if (!user_id || !pickup_location)
      return res.status(400).json({ error: 'user_id, pickup_location are required' });

    const [r] = await db.query(
      `INSERT INTO requests 
       (user_id, ambulance_id, hospital_id, pickup_location, drop_location, status, requested_at)
       VALUES (?,?,?,?,?,?, NOW())`,
      [
        user_id,
        ambulance_id || null,
        hospital_id || null,
        pickup_location,
        drop_location || null,
        status || 'pending'
      ]
    );

    res.status(201).json({
      request_id: r.insertId,
      user_id,
      ambulance_id: ambulance_id || null,
      hospital_id: hospital_id || null,
      pickup_location,
      drop_location,
      status: status || 'pending',
      requested_at: new Date()
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// 🟢 تحديث طلب
exports.updateRequest = async (req, res) => {
  try {
    const { user_id, ambulance_id, hospital_id, pickup_location, drop_location, status } = req.body;

    const [r] = await db.query(
      'UPDATE requests SET user_id=?, ambulance_id=?, hospital_id=?, pickup_location=?, drop_location=?, status=? WHERE request_id=?',
      [user_id, ambulance_id, hospital_id, pickup_location, drop_location, status, req.params.id]
    );

    if (!r.affectedRows) return res.status(404).json({ error: 'Request not found' });

    res.json({ message: 'Request updated' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// 🟢 حذف طلب
exports.deleteRequest = async (req, res) => {
  try {
    const [r] = await db.query('DELETE FROM requests WHERE request_id=?', [req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ error: 'Request not found' });
    res.json({ message: 'Request deleted' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// 🟢 جلب تفاصيل الطلب (مع joins)
exports.getRequestDetails = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT r.*, 
              u.full_name AS user_name, u.phone AS user_phone,
              a.plate_no, a.driver_name, 
              h.name AS hospital_name, h.location AS hospital_location
       FROM requests r
       LEFT JOIN users u ON u.user_id = r.user_id
       LEFT JOIN ambulances a ON a.ambulance_id = r.ambulance_id
       LEFT JOIN hospitals h ON h.hospital_id = r.hospital_id
       WHERE r.request_id = ?`,
      [req.params.id]
    );

    if (!rows.length) return res.status(404).json({ error: 'Request not found' });

    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// 🟢 إنهاء الطلب (Mark as done)
exports.completeRequest = async (req, res) => {
  try {
    const reqId = req.params.id;

    const [r] = await db.query(
      'UPDATE requests SET status=? WHERE request_id=?',
      ['completed', reqId]
    );

    if (!r.affectedRows) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json({ message: 'Ride marked as completed' });
  } catch (e) {
    console.error("❌ completeRequest error:", e);
    res.status(500).json({ error: 'Failed to complete request' });
  }
};
// ✅ طلبات يوزر معيّن
exports.getUserRequests = async (req, res) => {
  try {
    const userId = req.params.userId;
    const [rows] = await db.query(
      "SELECT * FROM requests WHERE user_id=? ORDER BY requested_at DESC",
      [userId]
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
