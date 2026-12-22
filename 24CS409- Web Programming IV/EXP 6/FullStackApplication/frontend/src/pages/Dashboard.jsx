
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  Stethoscope,
  CalendarDays,
  Clock,
  CheckCircle,
  Activity,
  ArrowUpRight,
  Plus,
  UserPlus,
  CalendarPlus,
  RefreshCw,
} from 'lucide-react'
import API from '../services/api'

function Dashboard() {
  const management = JSON.parse(
    localStorage.getItem('management') || '{}'
  )

  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    pendingAppointments: 0,
    approvedAppointments: 0,
    completedAppointments: 0,
    recentAppointments: [],
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDashboard = async () => {
    try {
      setError('')
      const response = await API.get('/dashboard')
      setStats(response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  const cards = [
    {
      title: 'Total Patients',
      value: stats.totalPatients,
      icon: Users,
      color: 'blue',
      description: 'Registered patients',
      link: '/patients',
    },
    {
      title: 'Total Doctors',
      value: stats.totalDoctors,
      icon: Stethoscope,
      color: 'green',
      description: 'Medical professionals',
      link: '/doctors',
    },
    {
      title: 'Total Appointments',
      value: stats.totalAppointments,
      icon: CalendarDays,
      color: 'purple',
      description: 'All appointments',
      link: '/appointments',
    },
    {
      title: 'Pending Appointments',
      value: stats.pendingAppointments,
      icon: Clock,
      color: 'orange',
      description: 'Awaiting approval',
      link: '/appointments',
    },
    {
      title: 'Approved Appointments',
      value: stats.approvedAppointments,
      icon: CheckCircle,
      color: 'teal',
      description: 'Confirmed bookings',
      link: '/appointments',
    },
    {
      title: 'Completed Appointments',
      value: stats.completedAppointments,
      icon: Activity,
      color: 'pink',
      description: 'Successfully completed',
      link: '/appointments',
    },
  ]

  if (loading) {
    return (
      <div className="dashboard-loading">
        <RefreshCw className="loading-icon" size={30} />
        <p>Loading hospital dashboard...</p>
      </div>
    )
  }

  return (
    <div className="dashboard-page">

      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div>
          <span className="welcome-tag">OVERVIEW</span>
          <h1>Welcome back, {management.name || 'Administrator'}!</h1>
          <p>
            Here's what's happening in your hospital today.
            Manage your hospital activities from one place.
          </p>
        </div>

        <div className="welcome-icon">
          <Activity size={45} />
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={fetchDashboard}>Retry</button>
        </div>
      )}

      {/* Statistics */}
      <div className="dashboard-section-heading">
        <div>
          <h2>Hospital Overview</h2>
          <p>Important hospital statistics at a glance</p>
        </div>
      </div>

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <Link
              to={card.link}
              className={`dashboard-stat-card ${card.color}`}
              key={card.title}
            >
              <div className="stat-card-top">
                <div className={`stat-icon ${card.color}`}>
                  <Icon size={23} />
                </div>

                <ArrowUpRight size={20} className="stat-arrow" />
              </div>

              <div className="stat-card-info">
                <p>{card.title}</p>
                <h2>{card.value}</h2>
                <span>{card.description}</span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section-heading quick-heading">
        <div>
          <h2>Quick Actions</h2>
          <p>Common hospital management tasks</p>
        </div>
      </div>

      <div className="quick-actions">
        <Link to="/patients" className="quick-action-card">
          <div className="quick-action-icon blue">
            <UserPlus size={23} />
          </div>
          <div>
            <h3>Manage Patients</h3>
            <p>Register and manage patients</p>
          </div>
          <ArrowUpRight size={19} />
        </Link>

        <Link to="/doctors" className="quick-action-card">
          <div className="quick-action-icon green">
            <Stethoscope size={23} />
          </div>
          <div>
            <h3>Manage Doctors</h3>
            <p>View and manage doctors</p>
          </div>
          <ArrowUpRight size={19} />
        </Link>

        <Link to="/appointments" className="quick-action-card">
          <div className="quick-action-icon purple">
            <CalendarPlus size={23} />
          </div>
          <div>
            <h3>Appointments</h3>
            <p>Schedule patient appointments</p>
          </div>
          <ArrowUpRight size={19} />
        </Link>
      </div>

      {/* Recent Appointments */}
      <div className="dashboard-table-card">
        <div className="table-heading">
          <div>
            <h2>Recent Appointments</h2>
            <p>Latest hospital appointment records</p>
          </div>

          <Link to="/appointments" className="view-all-link">
            View All <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {stats.recentAppointments.length > 0 ? (
                stats.recentAppointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      <strong>
                        {appointment.patient?.name || 'Unknown'}
                      </strong>
                    </td>
                    <td>
                      {appointment.doctor?.name || 'Unknown'}
                    </td>
                    <td>
                      {appointment.doctor?.specialization || '-'}
                    </td>
                    <td>
                      {new Date(
                        appointment.appointmentDate
                      ).toLocaleDateString()}
                    </td>
                    <td>{appointment.appointmentTime}</td>
                    <td>
                      <span
                        className={`status-badge ${(appointment.status || 'pending').toLowerCase()}`}
                      >
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-table">
                    <CalendarDays size={32} />
                    <p>No appointments available</p>
                    <Link to="/appointments">
                      <Plus size={16} /> Create Appointment
                    </Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Dashboard
