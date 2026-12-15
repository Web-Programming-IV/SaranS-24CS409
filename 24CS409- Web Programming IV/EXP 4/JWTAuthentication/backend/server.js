
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Test route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'JWT Authentication API is running!'
  })
})

// Authentication routes
app.use('/api/auth', authRoutes)

// Start server
const startServer = async () => {
  try {
    await connectDB()

    const PORT = process.env.PORT || 5001

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
