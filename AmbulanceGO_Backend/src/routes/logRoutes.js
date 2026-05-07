const express = require('express');
const router = express.Router();
const c = require('../controllers/logController');
router.get('/', c.getLogs);
router.get('/:id', c.getLogById);
router.post('/', c.createLog);
router.delete('/:id', c.deleteLog);
module.exports = router;
