
import { Bell, UserCircle, Search } from 'lucide-react'
import { useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  const pageTitles = {
    '/dashboard': 'Dashboard',
    '/patients': 'Patients',
    '/doctors': 'Doctors',
    '/appointments': 'Appointments'
  }

  const title = pageTitles[location.pathname] || 'Hospital Management'

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div>
          <h2>{title}</h2>
          <p>Hospital Management System</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={18} />
          <input placeholder="Search..." />
        </div>

        <button className="notification-button">
          <Bell size={21} />
          <span></span>
        </button>

        <div className="profile-section">
          <UserCircle size={35} />
          <div>
            <strong>Management</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
