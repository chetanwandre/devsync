const dotenv = require('dotenv');
dotenv.config();

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const session = require('express-session')
const MongoStore = require('connect-mongo').default
const passport = require('./config/passport')
const authRoutes = require('./routes/authRoutes')

connectDB()

const PORT = process.env.PORT || 5000
const app = express()

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}))


app.use(express.json())

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
  mongoUrl: process.env.MONGODB_URI,
  collectionName: 'sessions'
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7
  }
}));

app.use(passport.initialize())
app.use(passport.session())

app.use('/auth', authRoutes)

app.get('/health', (req, res) => {
    res.json({status: 'ok', message: 'DevSync server is running'})
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})