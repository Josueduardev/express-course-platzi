const prisma = require('../src/lib/prismaAdapter');

async function main() {

  await prisma.users.deleteMany();
  console.log(' All users deleted');
  // Crear usuarios
  const user1 = await prisma.users.create({
    data: {
      email: 'user1@example.com',
      password_hash: 'password123',
      username: 'User One',
      role: 'USER'
    }
  });

  const user2 = await prisma.users.create({
    data: {
      email: 'admin@example.com',
      password_hash: 'admin123',
      username: 'Admin User',
      role: 'ADMIN'
    }
  });

  console.log(' Sample users created:', user1, user2);


  // Crear bloques de tiempo
  const timeBlock1 = await prisma.timeBlock.create({
    data: {
      startTime: new Date('2023-10-01T09:00:00Z'),
      endTime: new Date('2023-10-01T10:00:00Z')
    }
  });

  const timeBlock2 = await prisma.timeBlock.create({
    data: {
      startTime: new Date('2023-10-01T10:00:00Z'),
      endTime: new Date('2023-10-01T11:00:00Z')
    }
  });

  // Crear citas
  await prisma.appointment.create({
    data: {
      date: new Date('2023-10-01T09:00:00Z'),
      user: { connect: { user_id: user1.user_id } },
      timeBlock: { connect: { id: timeBlock1.id } }
    }
  });

  await prisma.appointment.create({
    data: {
      date: new Date('2023-10-01T10:00:00Z'),
      user: { connect: { user_id: user2.user_id } },
      timeBlock: { connect: { id: timeBlock2.id } }
    }
  });
}
main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
