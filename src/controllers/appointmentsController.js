const appointmentService = require('../services/appointmentService')

exports.getUserAppointments = async (req, res) => {
  try {
    const userId = req.params.id;
    const appointments = await appointmentService.getUserAppointments(userId)
    res.json(appointments)
  } catch (error) {
    return res.status(500).json({
      error: "Error al obtener el historial de citas."
    })
  }
}