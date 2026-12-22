
import express from 'express'
import Patient from '../models/Patient.js'
import Doctor from '../models/Doctor.js'
import Appointment from '../models/Appointment.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

// GET dashboard statistics
router.get('/', protect, async (req, res) => {
  try {
    const totalPatients = await Patient.countDocuments()
    const totalDoctors = await Doctor.countDocuments()
    const totalAppointments = await Appointment.countDocuments()

    const pendingAppointments = await Appointment.countDocuments({
      status: 'Pending',
    })

    const approvedAppointments = await Appointment.countDocuments({
      status: 'Approved',
    })

    const completedAppointments = await Appointment.countDocuments({
      status: 'Completed',
    })

    const recentAppointments = await Appointment.find()
      .populate('patient', 'name')
      .populate('doctor', 'name specialization')
      .sort({ createdAt: -1 })
      .limit(5)

    res.status(200).json({
      totalPatients,
      totalDoctors,
      totalAppointments,
      pendingAppointments,
      approvedAppointments,
      completedAppointments,
      recentAppointments,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
})

export default router
