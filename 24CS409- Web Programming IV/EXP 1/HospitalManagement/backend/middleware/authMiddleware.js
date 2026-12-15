
import jwt from 'jsonwebtoken'

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Authentication required'
      })
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    req.user = {
      id: decoded.id,
      role: decoded.role
    }

    req.adminId = decoded.role === 'admin' ? decoded.id : null

    next()
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    })
  }
}

// Restrict access to selected roles
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'You are not authorized to access this resource'
      })
    }

    next()
  }
}

export default protect
