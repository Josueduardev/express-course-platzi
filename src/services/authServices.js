const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs')

const prisma = require('../lib/prismaAdapter')


const registerUser = async (username, email, password_hash, role) => {
  const hashedPassword = await bcrypt.hash(password_hash, 10);

  const newUser = await prisma.users.create({
    data: { username, email, password_hash: hashedPassword, role }
  })

  return newUser;
}

const loginUser = async (email, password_hash) => {
  const user = await prisma.users.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const validPassword = await bcrypt.compare(password_hash, user.password_hash);

  if (!validPassword) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign({
    id: user.user_id, role: user.role
  }, process.env.JWT_SECRET, { expiresIn: '4h' });

  return token;
}

module.exports = {
  loginUser,
  registerUser
};