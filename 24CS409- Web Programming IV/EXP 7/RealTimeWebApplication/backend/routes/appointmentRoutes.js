
import express from 'express'
import Appointment from '../models/Appointment.js'

const router = express.Router()

// Get all appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name email')
      .populate('doctor', 'name specialization')
      .sort({ createdAt: -1 })

    res.status(200).json(appointments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create appointment
router.post('/', async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body)

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patient', 'name email')
      .populate('doctor', 'name specialization')

    req.app.get('io').emit('appointment-added', populatedAppointment)

    res.status(201).json({
      message: 'Appointment created successfully',
      appointment: populatedAppointment,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update appointment status
router.put('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    )
      .populate('patient', 'name email')
      .populate('doctor', 'name specialization')

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' })
    }

    req.app.get('io').emit('appointment-updated', appointment)

    res.status(200).json({
      message: 'Appointment updated successfully',
      appointment,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete appointment
router.delete('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id)

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' })
    }

    req.app.get('io').emit('appointment-deleted', appointment._id)

    res.status(200).json({
      message: 'Appointment deleted successfully',
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
