
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Hospital,
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  LogOut,
} from 'lucide-react'

function Sidebar() {
  const navigate = useNavigate()

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Patients', path: '/patients', icon: Users },
    { name: 'Doctors', path: '/doctors', icon: Stethoscope },
    { name: 'Appointments', path: '/appointments', icon: CalendarDays },
  ]

  const handleLogout = () => {
    if (window.confirm('Return to the dashboard?')) {
      navigate('/dashboard')
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Hospital size={25} />
        </div>

        <div>
          <h2>MediCare</h2>
          <p>Hospital Management</p>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-live">
          <span>●</span>
          Real-Time System
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Dashboard Home</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
