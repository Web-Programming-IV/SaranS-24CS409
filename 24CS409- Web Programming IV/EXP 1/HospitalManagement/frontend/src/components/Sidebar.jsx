
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  Settings,
  Hospital,
  LogOut,
  ShieldCheck
} from 'lucide-react'

const Sidebar = ({ onLogout }) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const isAdmin = user?.role === 'admin'

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },

    ...(isAdmin
      ? [{ name: 'Management', path: '/management', icon: ShieldCheck }]
      : []),

    { name: 'Patients', path: '/patients', icon: Users },
    { name: 'Doctors', path: '/doctors', icon: Stethoscope },
    { name: 'Appointments', path: '/appointments', icon: CalendarDays },
    { name: 'Settings', path: '/settings', icon: Settings }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Hospital size={30} />
        <h2>HealthCare</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'menu-link active' : 'menu-link'
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="logout-button" onClick={onLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
