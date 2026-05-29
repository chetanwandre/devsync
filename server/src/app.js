const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

dotenv.config()
connectDB()

const PORT = process.env.PORT || 5000
const app = express()

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
    res.json({status: 'ok', message: 'DevSync server is running'})
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})