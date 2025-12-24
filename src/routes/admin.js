const { Router } = require('express');
const { createTimeBlocks, listReservation } = require('../controllers/adminController');
const authToken = require('../middleware/auth');

const router = Router();

router.post('/time-blocks', authToken, createTimeBlocks);
router.get('/reservations', authToken, listReservation);

module.exports = router;
