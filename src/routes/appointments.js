const { Router } = require('express');
const appointmentsController = require('../controllers/appointmentsController');
const authToken = require('../middleware/auth');

const router = Router();

router.get('/:id/appointments', authToken, appointmentsController.getUserAppointments);

module.exports = router;