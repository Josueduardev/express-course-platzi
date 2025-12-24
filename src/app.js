const express = require('express');
require('dotenv').config();
const routes = require('./routes')
const bodyParser = require('body-parser');
const morgan = require('morgan')
const errorHandler = require('./middleware/errorHandler')

const app = express();

app.use(bodyParser.json())
app.use(morgan('dev'))
app.use(errorHandler)

app.use('/api', routes);

app.get('/', (req, res) => {
  res.status(200).send(
    `<h1>Hola mundo desde curso de express.js - Platzi</h1>`
  )
})

module.exports = app



// app.get('/db-users', async (req, res) => {
//   try {
//     const users = await prisma.users.findMany();
//     res.json({
//       users
//     })
//   } catch (error) {
//     console.error(error)
//     res.status(500).json({
//       error: "Error al comunicarse con la base de datos"
//     })
//   }
// })
