const express = require('express');
const router = express.Router();
const c = require('../controllers/requestController');

router.get('/', c.getRequests);
router.get('/:id', c.getRequestById);
router.get('/:id/details', c.getRequestDetails);
router.post('/', c.createRequest);
router.put('/:id', c.updateRequest);
router.delete('/:id', c.deleteRequest);
router.put('/:id/complete', c.completeRequest);

//router.put('/:id/complete', c.completeRequest);
router.get('/user/:user_id', c.getUserRequests);

module.exports = router;
