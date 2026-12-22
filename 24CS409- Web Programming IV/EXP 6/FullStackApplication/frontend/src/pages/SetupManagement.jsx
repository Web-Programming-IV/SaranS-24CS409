
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Hospital, User, Mail, Lock } from 'lucide-react'
import API from '../services/api'

function SetupManagement() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await API.post(
        '/auth/setup-management',
        form
      )

      setSuccess(response.data.message)

      setTimeout(() => {
        navigate('/')
      }, 1500)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Account creation failed'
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
        <p>Hospital Management Portal</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <div className="input-group">
            <User size={18} />
            <input
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="input-group">
            <Mail size={18} />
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
          <div className="input-group">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="setup-link">
          Already registered? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default SetupManagement

