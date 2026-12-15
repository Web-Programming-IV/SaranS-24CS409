
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Hospital, User, Mail, ShieldCheck, LogOut } from 'lucide-react'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const [profile, setProfile] = useState(user)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get('/auth/me')
        setProfile(response.data.user)
      } catch (err) {
        logout()
        navigate('/', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [logout, navigate])

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  if (loading) {
    return <div className="dashboard-page">Loading profile...</div>
  }

  if (error) {
    return <div className="dashboard-page">{error}</div>
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Hospital Management</h1>
          <p>JWT Authentication Dashboard</p>
        </div>

        <button onClick={handleLogout} className="logout-button">
          <LogOut size={18} />
          Logout
        </button>
      </header>

      <div className="welcome-card">
        <ShieldCheck size={40} />
        <div>
          <h2>Welcome, {profile?.name}!</h2>
          <p>You are successfully authenticated using JWT.</p>
        </div>
      </div>

      <div className="profile-card">
        <h2>User Profile</h2>

        <div className="profile-item">
          <User size={20} />
          <span>Name: {profile?.name}</span>
        </div>

        <div className="profile-item">
          <Mail size={20} />
          <span>Email: {profile?.email}</span>
        </div>

        <div className="profile-item">
          <Hospital size={20} />
          <span>Role: {profile?.role}</span>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
