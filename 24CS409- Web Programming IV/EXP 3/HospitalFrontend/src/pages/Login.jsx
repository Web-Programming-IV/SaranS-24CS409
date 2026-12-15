
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Hospital, Mail, Lock, Eye, EyeOff } from 'lucide-react'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()

    if (!email || !password) {
      alert('Please enter email and password')
      return
    }

    // Temporary frontend login for EXP 3
    navigate('/dashboard')
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <Hospital size={42} />
        </div>

        <h1>Hospital Management</h1>
        <p className="login-subtitle">
          Welcome back! Please sign in.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <div className="input-box">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="input-box">
            <Lock size={19} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <p className="login-footer">
          Hospital Management System © 2026
        </p>

      </div>
    </div>
  )
}

export default Login
