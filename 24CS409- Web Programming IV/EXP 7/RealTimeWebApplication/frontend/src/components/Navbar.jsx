
import { useLocation } from 'react-router-dom'
import { Bell, Wifi, WifiOff, Hospital } from 'lucide-react'
import { useRealtime } from '../context/RealtimeContext'

function Navbar() {
  const location = useLocation()
  const { notifications, connected } = useRealtime()

  const pageTitles = {
    '/dashboard': 'Dashboard',
    '/patients': 'Patient Management',
    '/doctors': 'Doctor Management',
    '/appointments': 'Appointment Management',
  }

  const title = pageTitles[location.pathname] || 'Hospital Management'

  return (
    <header className="navbar">
      <div className="navbar-title">
        <div className="navbar-mobile-icon">
          <Hospital size={22} />
        </div>

        <div>
          <h2>{title}</h2>
          <p>Hospital Management System</p>
        </div>
      </div>

      <div className="navbar-actions">
        <div className={`navbar-connection ${connected ? 'online' : 'offline'}`}>
          {connected ? <Wifi size={16} /> : <WifiOff size={16} />}
          <span>{connected ? 'Live Connected' : 'Disconnected'}</span>
        </div>

        <div className="navbar-notifications">
          <Bell size={20} />
          {notifications.length > 0 && (
            <span className="notification-count">
              {notifications.length}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
