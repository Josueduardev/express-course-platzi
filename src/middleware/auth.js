const jwt = require('jsonwebtoken');

function authToken(req, res, next) {
  const token = req.header('Authorization')?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      error: "El acceso ha sido denegado. No se envio el token."
    })
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        error: "Token invalido"
      })
    }
    req.users = decoded;
    next();
  })
}

module.exports = authToken;