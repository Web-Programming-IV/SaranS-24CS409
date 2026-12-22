
import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import Admin from '../models/Admin.js'
import Doctor from '../models/Doctor.js'
import Patient from '../models/Patient.js'

const router = express.Router()


// CREATE FIRST MANAGEMENT ACCOUNT
router.post('/setup-management', async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Check whether a management account already exists
    const adminExists = await Admin.exists({})

    if (adminExists) {
      return res.status(403).json({
        message: 'Management account is already registered'
      })
    }

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Please enter name, email and password'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const emailExists = await Promise.all([
      Doctor.exists({ email: normalizedEmail }),
      Patient.exists({ email: normalizedEmail })
    ])

    if (emailExists.some(Boolean)) {
      return res.status(409).json({
        message: 'This email is already registered'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const admin = await Admin.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword
    })

    res.status(201).json({
      message: 'Management account created successfully',
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: 'admin'
      }
    })
  } catch (error) {
    console.error('Management Setup Error:', error)

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Email address already exists'
      })
    }

    res.status(500).json({
      message: 'Unable to create management account'
    })
  }
})

// COMMON LOGIN FUNCTION
const loginUser = async (Model, email, password, role) => {
  const user = await Model.findOne({
    email: email.trim().toLowerCase()
  }).select('+password')

  if (!user) return null

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) return null

  const token = jwt.sign(
    {
      id: user._id,
      role
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  )

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role
    }
  }
}

// MANAGEMENT LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password'
      })
    }

    const result = await loginUser(
      Admin,
      email,
      password,
      'admin'
    )

    if (!result) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    res.status(200).json({
      message: 'Management login successful',
      ...result
    })
  } catch (error) {
    console.error('Management Login Error:', error)
    res.status(500).json({
      message: 'Internal server error'
    })
  }
})

// DOCTOR LOGIN
router.post('/doctor-login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password'
      })
    }

    const result = await loginUser(
      Doctor,
      email,
      password,
      'doctor'
    )

    if (!result) {
      return res.status(401).json({
        message: 'Invalid doctor email or password'
      })
    }

    res.status(200).json({
      message: 'Doctor login successful',
      ...result
    })
  } catch (error) {
    console.error('Doctor Login Error:', error)
    res.status(500).json({
      message: 'Internal server error'
    })
  }
})

// PATIENT LOGIN
router.post('/patient-login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password'
      })
    }

    const result = await loginUser(
      Patient,
      email,
      password,
      'patient'
    )

    if (!result) {
      return res.status(401).json({
        message: 'Invalid patient email or password'
      })
    }

    res.status(200).json({
      message: 'Patient login successful',
      ...result
    })
  } catch (error) {
    console.error('Patient Login Error:', error)
    res.status(500).json({
      message: 'Internal server error'
    })
  }
})

export default router
