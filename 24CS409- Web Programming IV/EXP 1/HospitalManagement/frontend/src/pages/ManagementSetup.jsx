
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Hospital, User, Mail, Lock } from 'lucide-react'
import API from '../api'

function ManagementSetup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      const response = await API.post(
        '/auth/setup-management',
        form
      )

      setMessage(response.data.message)

      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create Management account.'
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

        <h1>Create Management Account</h1>

        <p className="login-subtitle">
          Register your first hospital administrator account.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <div className="login-input">
            <User size={19} />
            <input
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="login-input">
            <Mail size={19} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>
          <div className="login-input">
            <Lock size={19} />
            <input
              type="password"
              name="password"
              placeholder="Minimum 8 characters"
              minLength="8"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          {message && (
            <p style={{ color: 'green', marginTop: '15px' }}>
              {message}
            </p>
          )}

          <button
            className="login-button"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="login-footer">
          Already registered? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  )
}

export default ManagementSetup
