
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Hospital,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import API from '../services/api'

function Login() {
  const navigate = useNavigate()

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
      const response = await API.post('/auth/login', {
        email,
        password,
      })

      localStorage.setItem('token', response.data.token)
      localStorage.setItem(
        'management',
        JSON.stringify(response.data.management)
      )

      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-decoration decoration-one"></div>
      <div className="login-decoration decoration-two"></div>

      <div className="login-card">
        <div className="login-logo">
          <Hospital size={34} strokeWidth={2.2} />
        </div>

        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Hospital Management Portal</p>
        </div>

        <div className="login-divider">
          <span></span>
          <ShieldCheck size={17} />
          <span></span>
        </div>

        <form onSubmit={handleLogin}>
          <div className="login-field">
            <label>Email Address</label>
            <div className="input-group">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="login-field">
            <label>Password</label>
            <div className="input-group">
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
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button
            className="login-button"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              'Signing in...'
            ) : (
              <>
                Sign In <ArrowRight size={19} />
              </>
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>
            First time here?
          </p>
          <Link to="/setup-management">
            Create Management Account
          </Link>
        </div>

        <div className="login-security">
          <ShieldCheck size={15} />
          Secure Management Access
        </div>
      </div>
    </div>
  )
}

export default Login
