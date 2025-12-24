const { Router } = require('express');
const { register, login } = require('../controllers/authController');
const authToken = require('../middleware/auth');

const router = Router();

router.post('/register', register);
router.post('/login', login);


router.get('/protected-route', authToken, (req, res) => {
  res.send("Esta es una ruta protegida");
})

module.exports = router;
