
import express from 'express'
import http from 'http'
import cors from 'cors'
import dotenv from 'dotenv'
import { Server } from 'socket.io'

import connectDB from './config/db.js'
import patientRoutes from './routes/patientRoutes.js'
import doctorRoutes from './routes/doctorRoutes.js'
import appointmentRoutes from './routes/appointmentRoutes.js'

dotenv.config()

const app = express()
const server = http.createServer(app)

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
}))
app.use(express.json())

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
})

// Make Socket.IO available inside routes
app.set('io', io)

// API routes
app.use('/api/patients', patientRoutes)
app.use('/api/doctors', doctorRoutes)
app.use('/api/appointments', appointmentRoutes)

// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Real-Time Hospital Management API is running!',
  })
})

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id)

  socket.on('disconnect', () => {
    console.log('A user disconnected:', socket.id)
  })
})

// Start server
const startServer = async () => {
  try {
    await connectDB()

    const PORT = process.env.PORT || 5003

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
