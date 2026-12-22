
import express from 'express'
import Patient from '../models/Patient.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL PATIENTS
router.get('/', protect, async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 })

    res.status(200).json(patients)
  } catch (error) {
    console.error('Get Patients Error:', error)

    res.status(500).json({
      message: 'Unable to retrieve patients'
    })
  }
})

// REGISTER NEW PATIENT
router.post('/', protect, async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      phone,
      email,
      bloodGroup,
      disease,
      address
    } = req.body

    if (!name || age === undefined || !gender || !phone || !disease) {
      return res.status(400).json({
        message: 'Please fill all required fields'
      })
    }

    const normalizedPhone = phone.trim()
    const normalizedEmail = email?.trim().toLowerCase()

    // Check existing phone number
    const existingPhone = await Patient.findOne({
      phone: normalizedPhone
    })

    if (existingPhone) {
      return res.status(409).json({
        message: 'This phone number is already registered'
      })
    }

    // Check existing email
    if (normalizedEmail) {
      const existingEmail = await Patient.findOne({
        email: normalizedEmail
      })

      if (existingEmail) {
        return res.status(409).json({
          message: 'This email address is already registered'
        })
      }
    }

    const patient = await Patient.create({
      name,
      age,
      gender,
      phone: normalizedPhone,
      email: normalizedEmail || undefined,
      bloodGroup,
      disease,
      address
    })

    res.status(201).json({
      message: 'Patient registered successfully',
      patient
    })

  } catch (error) {
    console.error('Register Patient Error:', error)

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Duplicate phone number or email address'
      })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      })
    }

    res.status(500).json({
      message: 'Unable to register patient'
    })
  }
})

// DELETE PATIENT
router.delete('/:id', protect, async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id)

    if (!patient) {
      return res.status(404).json({
        message: 'Patient not found'
      })
    }

    res.status(200).json({
      message: 'Patient deleted successfully'
    })
  } catch (error) {
    console.error('Delete Patient Error:', error)

    res.status(400).json({
      message: 'Invalid patient ID'
    })
  }
})

export default router
