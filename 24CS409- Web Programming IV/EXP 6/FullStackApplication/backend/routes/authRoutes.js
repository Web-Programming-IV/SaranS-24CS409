
import express from 'express'
import jwt from 'jsonwebtoken'
import Management from '../models/management.js'

const router = express.Router()

// CREATE management account
router.post('/setup-management', async (req, res) => {
  try {
    const existingManagement = await Management.findOne()

    if (existingManagement) {
      return res.status(403).json({
        message: 'Management account already exists',
      })
    }

    const { name, email, password } = req.body

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({
        message: 'Enter name, email and password of at least 6 characters',
      })
    }

    const management = await Management.create({
      name,
      email,
      password,
    })

    res.status(201).json({
      message: 'Management account created successfully',
      management: {
        id: management._id,
        name: management.name,
        email: management.email,
      },
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// MANAGEMENT LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const management = await Management.findOne({ email })

    if (!management) {
      return res.status(401).json({
        message: 'Invalid email or password',
      })
    }

    const isMatch = await management.comparePassword(password)

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password',
      })
    }

    const token = jwt.sign(
      {
        id: management._id,
        role: management.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.status(200).json({
      message: 'Login successful',
      token,
      management: {
        id: management._id,
        name: management.name,
        email: management.email,
        role: management.role,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
