
import {
  Users,
  Stethoscope,
  CalendarCheck,
  IndianRupee,
  Clock,
  ArrowUpRight
} from 'lucide-react'

import DashboardCard from '../components/DashboardCard'

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Patients',
      value: '2,450',
      icon: Users,
      color: '#2563eb',
      change: '+12.5%'
    },
    {
      title: 'Total Doctors',
      value: '85',
      icon: Stethoscope,
      color: '#16a34a',
      change: '+8.2%'
    },
    {
      title: 'Appointments',
      value: '320',
      icon: CalendarCheck,
      color: '#9333ea',
      change: '+15.3%'
    },
    {
      title: 'Total Revenue',
      value: '₹4,50,000',
      icon: IndianRupee,
      color: '#ea580c',
      change: '+10.8%'
    }
  ]

  const appointments = [
    { patient: 'Rahul Kumar', doctor: 'Dr. Priya', time: '09:00 AM', status: 'Confirmed' },
    { patient: 'Ananya Sharma', doctor: 'Dr. Arjun', time: '10:30 AM', status: 'Pending' },
    { patient: 'Vikram Singh', doctor: 'Dr. Meera', time: '11:00 AM', status: 'Confirmed' },
    { patient: 'Sneha Patel', doctor: 'Dr. Ravi', time: '12:30 PM', status: 'Cancelled' }
  ]

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back, Admin! Here's what's happening today.</p>
        </div>

        <button className="report-button">
          <ArrowUpRight size={18} />
          View Reports
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <DashboardCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="dashboard-content">
        <div className="appointments-section">
          <div className="section-header">
            <div>
              <h2>Recent Appointments</h2>
              <p>Latest patient appointments</p>
            </div>
            <button className="view-all-button">View All</button>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((appointment, index) => (
                  <tr key={index}>
                    <td>{appointment.patient}</td>
                    <td>{appointment.doctor}</td>
                    <td>{appointment.time}</td>
                    <td>
                      <span className={`status ${appointment.status.toLowerCase()}`}>
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="activity-section">
          <h2>Today's Overview</h2>

          <div className="activity-item">
            <Clock size={20} />
            <div>
              <h4>Appointments Today</h4>
              <p>24 scheduled appointments</p>
            </div>
          </div>

          <div className="activity-item">
            <Users size={20} />
            <div>
              <h4>New Patients</h4>
              <p>12 patients registered today</p>
            </div>
          </div>

          <div className="activity-item">
            <Stethoscope size={20} />
            <div>
              <h4>Available Doctors</h4>
              <p>18 doctors available now</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
