const { registerUser, loginUser } = require('../services/authServices')

const register = async (req, res) => {
  try {
    const { username, email, password_hash, role } = req.body;
    await registerUser(username, email, password_hash, role)
    return res.status(201).json({ message: "User registered" })
  } catch (error) {
    return res.status(400).json({
      error: error.message
    })
  }
};

const login = async (req, res) => {
  try {
    const { email, password_hash } = req.body;
    const token = await loginUser(email, password_hash);
    return res.json({ token });
  } catch (error) {
    return res.status(400).json({
      error: error.message
    })
  }
}

module.exports = {
  register,
  login
}