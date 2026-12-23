
import express from 'express'
import Patient from '../models/Patient.js'

const router = express.Router()

// Get all patients
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 })
    res.status(200).json(patients)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add a new patient
router.post('/', async (req, res) => {
  try {
    const patient = await Patient.create(req.body)

    // Real-time notification
    req.app.get('io').emit('patient-added', patient)

    res.status(201).json({
      message: 'Patient added successfully',
      patient,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update patient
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

    req.app.get('io').emit('patient-updated', patient)

    res.status(200).json({
      message: 'Patient updated successfully',
      patient,
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete patient
router.delete('/:id', async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id)

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' })
    }

    req.app.get('io').emit('patient-deleted', patient._id)

    res.status(200).json({ message: 'Patient deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
