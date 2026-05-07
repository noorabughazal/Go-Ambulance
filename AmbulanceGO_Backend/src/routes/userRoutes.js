const express = require('express');
const router = express.Router();
const c = require('../controllers/userController');

// === Users CRUD ===
router.get('/', c.getUsers);
router.get('/:id', c.getUserById);
router.post('/', c.createUser);
router.put('/:id', c.updateUser);
router.delete('/:id', c.deleteUser);

// === User Requests ===
router.get('/:id/requests', c.getUserRequests);

// === Profile APIs ===
router.get('/me', c.getMe);
router.put('/me', c.updateMe);

module.exports = router;
