
import {
  UserRound,
  CalendarDays,
  HeartPulse,
  ShieldCheck
} from 'lucide-react'

const PatientDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Patient Dashboard</h1>
          <p>Welcome back, {user?.name || 'Patient'}!</p>
        </div>
        <UserRound size={32} />
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <UserRound size={25} />
          <h2>My Profile</h2>
          <p>View your account information</p>
        </div>

        <div className="dashboard-card">
          <CalendarDays size={25} />
          <h2>Appointments</h2>
          <p>Manage your hospital visits</p>
        </div>

        <div className="dashboard-card">
          <HeartPulse size={25} />
          <h2>Health Records</h2>
          <p>Keep track of your health</p>
        </div>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <h2>My Account Information</h2>
        </div>

        <div style={{ padding: '24px' }}>
          <p><strong>Name:</strong> {user?.name || 'Not available'}</p>
          <p><strong>Email:</strong> {user?.email || 'Not available'}</p>
          <p><strong>Account Type:</strong> Patient</p>

          <p style={{ marginTop: '20px', color: '#64748b' }}>
            <ShieldCheck size={17} style={{ verticalAlign: 'middle' }} />
            {' '}Your patient account is active.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PatientDashboard

