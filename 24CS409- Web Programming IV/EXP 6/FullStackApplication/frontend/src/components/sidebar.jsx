
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  LogOut,
  Hospital,
} from 'lucide-react'

function Sidebar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('management')
    navigate('/')
  }

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Patients',
      path: '/patients',
      icon: Users,
    },
    {
      name: 'Doctors',
      path: '/doctors',
      icon: Stethoscope,
    },
    {
      name: 'Appointments',
      path: '/appointments',
      icon: CalendarDays,
    },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Hospital size={30} />
        <div>
          <h2>MediCare</h2>
          <span>Hospital Admin</span>
        </div>
      </div>

      <p className="sidebar-heading">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'menu-link active' : 'menu-link'
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
