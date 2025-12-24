const { Router } = require('express');
const authToken = require('../middleware/auth');
const reservationController = require('../controllers/reservationController')

const router = Router();

router.post('/', authToken, reservationController.createReservation);
router.get('/:id', authToken, reservationController.getReservation);
router.put('/:id', authToken, reservationController.updateReservation);
router.delete('/:id', authToken, reservationController.deleteReservation);


module.exports = router;