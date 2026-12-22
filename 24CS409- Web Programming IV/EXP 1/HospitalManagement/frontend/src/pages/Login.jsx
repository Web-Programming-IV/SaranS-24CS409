
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'
import {
  Hospital,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  Stethoscope,
  UserRound
} from 'lucide-react'

function Login() {
  const navigate = useNavigate()

  const [role, setRole] = useState('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const endpoints = {
        admin: '/auth/login',
        doctor: '/auth/doctor-login',
        patient: '/auth/patient-login'
      }

      const response = await API.post(endpoints[role], {
        email: email.trim().toLowerCase(),
        password
      })

      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))

      localStorage.removeItem('admin')

      if (role === 'doctor') {
        navigate('/doctor-dashboard')
      } else if (role === 'patient') {
        navigate('/patient-dashboard')
      } else {
        navigate('/')
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <Hospital size={38} />
        </div>

        <h1>Welcome Back</h1>

        <p className="login-subtitle">
          Sign in to your Hospital Management System
        </p>

        <label>Login As</label>

        <div className="role-selector">
          <button
            type="button"
            className={role === 'admin' ? 'role-option selected' : 'role-option'}
            onClick={() => {
              setRole('admin')
              setError('')
            }}
          >
            <ShieldCheck size={19} />
            Management
          </button>

          <button
            type="button"
            className={role === 'doctor' ? 'role-option selected' : 'role-option'}
            onClick={() => {
              setRole('doctor')
              setError('')
            }}
          >
            <Stethoscope size={19} />
            Doctor
          </button>

          <button
            type="button"
            className={role === 'patient' ? 'role-option selected' : 'role-option'}
            onClick={() => {
              setRole('patient')
              setError('')
            }}
          >
            <UserRound size={19} />
            Patient
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <div className="login-input">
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

          <div className="login-input">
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
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button
            className="login-button"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="login-footer">
  Hospital Management System
</p>

{role === 'admin' && (
  <p style={{ textAlign: 'center', marginTop: '15px' }}>
    First time here?{' '}
    <a
      href="/setup-management"
      style={{
        color: '#2563eb',
        fontWeight: '600',
        textDecoration: 'none'
      }}
    >
      Create Management Account
    </a>
  </p>
)}
      </div>
    </div>
  )
}

export default Login
