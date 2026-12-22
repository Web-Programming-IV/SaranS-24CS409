
import { Search, Bell, ChevronDown } from 'lucide-react'

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <div>
          <h2>Hospital Management</h2>
          <p>Manage your hospital efficiently</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <button className="notification-button">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div className="admin-info">
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>
          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  )
}

export default Navbar

