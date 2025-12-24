const { createTimeBlockService, listReservationService } = require('../services/adminServices')

const createTimeBlocks = async (req, res) => {
  if (req.users.role !== 'ADMIN') {
    return res.status(403).json({ error: "Access denied" })
  }
  const { startTime, endTime } = req.body;

  try {
    const newTimeBlock = await createTimeBlockService(startTime, endTime);
    return res.status(201).json(newTimeBlock);
  } catch (error) {
    return res.status(400).json({
      error: error.message
    })
  }
};


const listReservation = async (req, res) => {
  if (req.users.role !== 'ADMIN') {
    return res.status(403).json({ error: "Access denied" })
  }
  try {
    const reservations = await listReservationService();
    return res.json(reservations)
  } catch (error) {
    return res.status(500).json({
      error: 'Error fetching reservations'
    })
  }
}

module.exports = {
  createTimeBlocks,
  listReservation
}