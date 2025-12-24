const prisma = require('../lib/prismaAdapter');

const createTimeBlockService = async (startTime, endTime) => {
  const newTimeBlock = await prisma.timeBlock.create({
    data: {
      startTime: new Date(startTime),
      endTime: new Date(endTime)
    }
  });
  return newTimeBlock
}

const listReservationService = async () => {
  const reservations = await prisma.appointment.findMany({
    include: {
      user: true,
      timeBlock: true
    }
  });
  return reservations;
}


module.exports = {
  createTimeBlockService,
  listReservationService
}