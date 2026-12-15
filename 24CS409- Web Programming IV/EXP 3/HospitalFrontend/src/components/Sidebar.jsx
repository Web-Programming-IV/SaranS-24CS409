
import { NavLink } from 'react-router-dom'
import {
  Hospital,
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  LogOut
} from 'lucide-react'

function Sidebar() {
  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: <LayoutDashboard size={20} />
    },
    {
      name: 'Patients',
      path: '/patients',
      icon: <Users size={20} />
    },
    {
      name: 'Doctors',
      path: '/doctors',
      icon: <Stethoscope size={20} />
    },
    {
      name: 'Appointments',
      path: '/appointments',
      icon: <CalendarDays size={20} />
    }
  ]

  const handleLogout = () => {
    window.location.href = '/'
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Hospital size={32} />
        <div>
          <h2>MedCare</h2>
          <span>Hospital System</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-label">MAIN MENU</p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'menu-item active' : 'menu-item'
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">
        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
