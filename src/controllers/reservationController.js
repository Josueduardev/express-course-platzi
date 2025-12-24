const reservationService = require("../services/reservationServices")

exports.createReservation = async (req, res) => {
  try {
    const reservation = await reservationService.createReservation(
      Object.assign({}, req.body, { userId: req.users?.id })
    )
    res.status(201).json({ reservation })
  } catch (error) {
    return res.status(400).json({
      error: error.message
    })
  }
}
exports.updateReservation = async (req, res) => {
  try {
    const reservation = await reservationService.updateReservation(
      req.params.id,
      req.body
    )
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    return res.status(400).json({
      error: error.message
    })
  }
}

exports.getReservation = async (req, res) => {
  try {
    const reservation = await reservationService.getReservation(req.params.id);
    if (!reservation) {
      return res.status(404).json({
        error: "Reservation Not Found"
      })
    };

    res.json(reservation)
  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}

exports.deleteReservation = async (req, res) => {
  try {
    const reservationToDel = await reservationService.deleteReservation(req.params.id);
    if (!reservationToDel) {
      return res.status(404).json({
        error: "Reservation Not Found"
      })
    };
  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}