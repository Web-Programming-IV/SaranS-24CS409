
import express from 'express'
import mongoose from 'mongoose'
import Patient from '../models/patient.js'

const router = express.Router()

// GET: Get all patients
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: patients.length,
      data: patients
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// GET: Get one patient
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid patient ID'
      })
    }

    const patient = await Patient.findById(id)

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      })
    }

    res.status(200).json({
      success: true,
      data: patient
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// POST: Add a new patient
router.post('/', async (req, res) => {
  try {
    const patient = await Patient.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Patient added successfully',
      data: patient
    })
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 400).json({
      success: false,
      message: error.code === 11000
        ? 'Email already exists'
        : error.message
    })
  }
})

// PUT: Update a patient
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid patient ID'
      })
    }

    const patient = await Patient.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    )

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Patient updated successfully',
      data: patient
    })
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 400).json({
      success: false,
      message: error.code === 11000
        ? 'Email already exists'
        : error.message
    })
  }
})

// DELETE: Delete a patient
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid patient ID'
      })
    }

    const patient = await Patient.findByIdAndDelete(id)

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Patient deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

export default router
