
import express from 'express'
import bcrypt from 'bcryptjs'
import Admin from '../models/Admin.js'
import Doctor from '../models/Doctor.js'
import Patient from '../models/Patient.js'
import protect, { authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

// Only management can access these routes
router.use(protect, authorize('admin'))

// CREATE DOCTOR ACCOUNT
router.post('/doctors', async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      specialty,
      experience,
      phone
    } = req.body

    if (!name || !email || !password || !specialty ||
        experience === undefined || !phone) {
      return res.status(400).json({
        message: 'Please fill all required doctor details'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const emailExists = await Promise.all([
      Admin.exists({ email: normalizedEmail }),
      Doctor.exists({ email: normalizedEmail }),
      Patient.exists({ email: normalizedEmail })
    ])

    if (emailExists.some(Boolean)) {
      return res.status(409).json({
        message: 'This email address is already registered'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const doctor = await Doctor.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      specialty,
      experience: Number(experience),
      phone: phone.trim()
    })

    res.status(201).json({
      message: 'Doctor account created successfully',
      doctor: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        specialty: doctor.specialty,
        experience: doctor.experience,
        phone: doctor.phone,
        status: doctor.status
      }
    })

  } catch (error) {
    console.error('Create Doctor Error:', error)

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Doctor email or phone number already exists'
      })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      })
    }

    res.status(500).json({
      message: 'Unable to create doctor account'
    })
  }
})

// CREATE PATIENT ACCOUNT
router.post('/patients', async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      phone,
      email,
      password,
      bloodGroup,
      disease,
      address
    } = req.body

    if (!name || age === undefined || !gender || !phone ||
        !email || !password || !disease) {
      return res.status(400).json({
        message: 'Please fill all required patient details'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const emailExists = await Promise.all([
      Admin.exists({ email: normalizedEmail }),
      Doctor.exists({ email: normalizedEmail }),
      Patient.exists({ email: normalizedEmail })
    ])

    if (emailExists.some(Boolean)) {
      return res.status(409).json({
        message: 'This email address is already registered'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const patient = await Patient.create({
      name,
      age: Number(age),
      gender,
      phone: phone.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      bloodGroup,
      disease,
      address
    })

    res.status(201).json({
      message: 'Patient account created successfully',
      patient: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone
      }
    })

  } catch (error) {
    console.error('Create Patient Error:', error)

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Patient email or phone number already exists'
      })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      })
    }

    res.status(500).json({
      message: 'Unable to create patient account'
    })
  }
})

export default router
