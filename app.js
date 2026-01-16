const express = require('express')
const dotenv = require('dotenv')

const studentRoute = require('./src/routes/studentRoute')

dotenv.config()
const app = express()

app.use(express.json())

app.use('/api', studentRoute)


module.exports = app
