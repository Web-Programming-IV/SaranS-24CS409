
import { Bell, Search } from 'lucide-react'
import { useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  const management = JSON.parse(
    localStorage.getItem('management') || '{}'
  )

  const pageTitles = {
    '/dashboard': 'Dashboard',
    '/patients': 'Patient Management',
    '/doctors': 'Doctor Management',
    '/appointments': 'Appointment Management',
  }

  const title = pageTitles[location.pathname] || 'Dashboard'

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h2>{title}</h2>
        <p>Welcome to Hospital Management System</p>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        <button className="notification-button" type="button">
          <Bell size={21} />
        </button>

        <div className="navbar-profile">
          <div className="profile-avatar">
            {management.name?.charAt(0).toUpperCase() || 'M'}
          </div>

          <div>
            <h4>{management.name || 'Management'}</h4>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar

