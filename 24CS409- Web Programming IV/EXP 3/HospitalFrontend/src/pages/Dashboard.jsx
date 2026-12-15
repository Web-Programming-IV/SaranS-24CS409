
import {
  Users,
  Stethoscope,
  CalendarDays,
  Activity,
  Clock,
  CheckCircle
} from 'lucide-react'

function Dashboard() {
  const stats = [
    {
      title: 'Total Patients',
      value: '120',
      icon: <Users size={25} />,
      color: 'blue'
    },
    {
      title: 'Total Doctors',
      value: '15',
      icon: <Stethoscope size={25} />,
      color: 'green'
    },
    {
      title: 'Appointments',
      value: '48',
      icon: <CalendarDays size={25} />,
      color: 'purple'
    },
    {
      title: 'Available Beds',
      value: '32',
      icon: <Activity size={25} />,
      color: 'orange'
    }
  ]

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to Hospital Management System</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className={`stat-icon ${item.color}`}>
              {item.icon}
            </div>

            <div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="content-card">
          <h2>Recent Appointments</h2>

          <div className="appointment-item">
            <div>
              <h4>Arun Kumar</h4>
              <p>Cardiology</p>
            </div>
            <span className="status confirmed">
              <CheckCircle size={15} /> Confirmed
            </span>
          </div>

          <div className="appointment-item">
            <div>
              <h4>Priya Sharma</h4>
              <p>Neurology</p>
            </div>
            <span className="status pending">
              <Clock size={15} /> Pending
            </span>
          </div>

          <div className="appointment-item">
            <div>
              <h4>Rahul Kumar</h4>
              <p>Orthopedics</p>
            </div>
            <span className="status confirmed">
              <CheckCircle size={15} /> Confirmed
            </span>
          </div>
        </div>

        <div className="content-card">
          <h2>Hospital Overview</h2>
          <div className="overview-item">
            <span>Patient Satisfaction</span>
            <strong>95%</strong>
          </div>
          <div className="overview-item">
            <span>Doctor Availability</span>
            <strong>85%</strong>
          </div>
          <div className="overview-item">
            <span>Appointment Completion</span>
            <strong>92%</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
