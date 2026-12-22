
import express from 'express'
import Doctor from '../models/Doctor.js'

const router = express.Router()

// GET all doctors
router.get('/', async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 })
    res.status(200).json(doctors)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET doctor by ID
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' })
    }

    res.status(200).json(doctor)
  } catch (error) {
    res.status(400).json({ message: 'Invalid doctor ID' })
  }
})

// ADD doctor
router.post('/', async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body)

    res.status(201).json({
      message: 'Doctor added successfully',
      doctor,
    })
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 400).json({
      message: error.code === 11000
        ? 'Email already exists'
        : error.message,
    })
  }
})

// UPDATE doctor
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

    res.status(200).json({
      message: 'Doctor updated successfully',
      doctor,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE doctor
router.delete('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id)

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' })
    }

    res.status(200).json({ message: 'Doctor deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: 'Invalid doctor ID' })
  }
})

export default router
