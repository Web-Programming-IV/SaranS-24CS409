
import express from 'express'
import Doctor from '../models/Doctor.js'

const router = express.Router()

// Get all doctors
router.get('/', async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 })
    res.status(200).json(doctors)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add a new doctor
router.post('/', async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body)

    req.app.get('io').emit('doctor-added', doctor)

    res.status(201).json({
      message: 'Doctor added successfully',
      doctor,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update doctor
router.put('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' })
    }

    req.app.get('io').emit('doctor-updated', doctor)

    res.status(200).json({
      message: 'Doctor updated successfully',
      doctor,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete doctor
router.delete('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id)

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' })
    }

    req.app.get('io').emit('doctor-deleted', doctor._id)

    res.status(200).json({ message: 'Doctor deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
