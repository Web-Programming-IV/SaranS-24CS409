
import { useNavigate } from 'react-router-dom'
import { Hospital, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Hospital size={26} />
        <span>Hospital Management</span>
      </div>

      <div className="navbar-user">
        <span>{user?.name || 'User'}</span>

        <button onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
