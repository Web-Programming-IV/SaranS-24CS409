
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import patientRoutes from './routes/patientRoutes.js'

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Test API route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Hospital Management REST API is running!'
  })
})

// Patient API routes
app.use('/api/patients', patientRoutes)

// Connect database and start server
const startServer = async () => {
  try {
    await connectDB()

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
