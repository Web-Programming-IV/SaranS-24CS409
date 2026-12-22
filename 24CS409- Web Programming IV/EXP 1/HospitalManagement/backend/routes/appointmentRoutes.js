
import express from 'express'
import mongoose from 'mongoose'
import protect, { authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

// Get appointments assigned to the logged-in doctor
router.get('/doctor', protect, authorize('doctor'), async (req, res) => {
  try {
    const appointments = await mongoose.connection.db
      .collection('appointments')
      .find({
        doctorId: new mongoose.Types.ObjectId(req.user.id)
      })
      .sort({ createdAt: -1 })
      .toArray()

    res.status(200).json(appointments)
  } catch (error) {
    console.error('Doctor Appointments Error:', error)

    res.status(500).json({
      message: 'Unable to fetch appointments'
    })
  }
})

export default router
