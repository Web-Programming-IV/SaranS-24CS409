
import express from 'express'
import Patient from '../models/Patient.js'

const router = express.Router()

// GET all patients
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 })
    res.status(200).json(patients)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET patient by ID
router.get('/:id', async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' })
    }

    res.status(200).json(patient)
  } catch (error) {
    res.status(400).json({ message: 'Invalid patient ID' })
  }
})

// ADD patient
router.post('/', async (req, res) => {
  try {
    const patient = await Patient.create(req.body)
    res.status(201).json({
      message: 'Patient added successfully',
      patient,
    })
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 400).json({
      message: error.code === 11000
        ? 'Email already exists'
        : error.message,
    })
  }
})

// UPDATE patient
router.put('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' })
    }

    res.status(200).json({
      message: 'Patient updated successfully',
      patient,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE patient
router.delete('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id)

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' })
    }

    res.status(200).json({ message: 'Patient deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: 'Invalid patient ID' })
  }
})

export default router
