
import { useEffect, useState } from 'react'
import {
  Users,
  Stethoscope,
  CalendarDays,
  Activity,
  Wifi,
  WifiOff,
  Clock,
  Bell,
} from 'lucide-react'

import API from '../services/api'
import { useRealtime } from '../context/RealtimeContext'

function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    pending: 0,
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { notifications, connected } = useRealtime()

  const fetchDashboard = async () => {
    try {
      const [patientsRes, doctorsRes, appointmentsRes] =
        await Promise.all([
          API.get('/patients'),
          API.get('/doctors'),
          API.get('/appointments'),
        ])

      const appointments = appointmentsRes.data

      setStats({
        patients: patientsRes.data.length,
        doctors: doctorsRes.data.length,
        appointments: appointments.length,
        pending: appointments.filter(
          (appointment) => appointment.status === 'Pending'
        ).length,
      })

      setError('')
    } catch (err) {
      setError('Unable to load dashboard data. Check your backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  useEffect(() => {
    const events = [
      'patient-added',
      'patient-updated',
      'patient-deleted',
      'doctor-added',
      'doctor-updated',
      'doctor-deleted',
      'appointment-added',
      'appointment-updated',
      'appointment-deleted',
    ]

    events.forEach((event) => {
      // Refresh dashboard after real-time changes
      import('../services/socket').then(({ default: socket }) => {
        socket.on(event, fetchDashboard)
      })
    })

    return () => {
      import('../services/socket').then(({ default: socket }) => {
        events.forEach((event) => {
          socket.off(event, fetchDashboard)
        })
      })
    }
  }, [])

  const cards = [
    {
      title: 'Total Patients',
      value: stats.patients,
      icon: Users,
      color: 'blue',
    },
    {
      title: 'Total Doctors',
      value: stats.doctors,
      icon: Stethoscope,
      color: 'green',
    },
    {
      title: 'Appointments',
      value: stats.appointments,
      icon: CalendarDays,
      color: 'purple',
    },
    {
      title: 'Pending Appointments',
      value: stats.pending,
      icon: Clock,
      color: 'orange',
    },
  ]

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Hospital Dashboard</h1>
          <p>Real-time hospital management overview</p>
        </div>

        <div className={`connection-status ${connected ? 'online' : 'offline'}`}>
          {connected ? <Wifi size={18} /> : <WifiOff size={18} />}
          {connected ? 'Live Connected' : 'Disconnected'}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p className="loading-text">Loading dashboard...</p>
      ) : (
        <>
          <div className="dashboard-cards">
            {cards.map((card) => {
              const Icon = card.icon

              return (
                <div className="dashboard-card" key={card.title}>
                  <div className={`dashboard-icon ${card.color}`}>
                    <Icon size={25} />
                  </div>

                  <div>
                    <p>{card.title}</p>
                    <h2>{card.value}</h2>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="dashboard-content">
            <section className="dashboard-panel">
              <h2>
                <Activity size={20} />
                System Overview
              </h2>

              <p>
                Your hospital management system is monitoring patient,
                doctor, and appointment activities.
              </p>

              <div className="overview-status">
                <span>WebSocket Status</span>
                <strong>{connected ? 'Connected' : 'Disconnected'}</strong>
              </div>
            </section>

            <section className="dashboard-panel">
              <h2>
                <Bell size={20} />
                Recent Notifications
              </h2>

              {notifications.length === 0 ? (
                <p>No recent notifications.</p>
              ) : (
                <div className="notification-list">
                  {notifications.slice(0, 6).map((notification) => (
                    <div className="notification-item" key={notification.id}>
                      <p>{notification.message}</p>
                      <small>{notification.time}</small>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  )
}

export default Dashboard

