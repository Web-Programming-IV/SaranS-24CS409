
import jwt from 'jsonwebtoken'
import Management from '../models/management.js'

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Not authorized. Please login.',
      })
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const management = await Management.findById(decoded.id).select('-password')

    if (!management) {
      return res.status(401).json({
        message: 'Management account not found',
      })
    }

    req.management = management

    next()
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token',
    })
  }
}

export default protect
