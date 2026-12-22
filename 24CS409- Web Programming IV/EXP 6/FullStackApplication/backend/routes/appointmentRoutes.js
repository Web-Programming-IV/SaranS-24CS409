
import express from 'express'
import Appointment from '../models/Appointment.js'

const router = express.Router()

// GET all appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization')
      .sort({ createdAt: -1 })

    res.status(200).json(appointments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET appointment by ID
router.get('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization')

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' })
    }

    res.status(200).json(appointment)
  } catch (error) {
    res.status(400).json({ message: 'Invalid appointment ID' })
  }
})

// ADD appointment
router.post('/', async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body)

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization')

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment: populatedAppointment,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE appointment
router.put('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization')

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' })
    }

    res.status(200).json({
      message: 'Appointment updated successfully',
      appointment,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE appointment
router.delete('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id)

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' })
    }

    res.status(200).json({ message: 'Appointment deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: 'Invalid appointment ID' })
  }
})

export default router
