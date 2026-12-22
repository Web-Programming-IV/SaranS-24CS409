
import { useEffect, useState } from 'react'
import { Stethoscope, CalendarDays, Users, Clock } from 'lucide-react'
import API from '../api'

const DoctorDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const response = await API.get('/appointments/doctor')
        setAppointments(response.data)
      } catch (error) {
        console.error('Unable to load appointments:', error)
      } finally {
        setLoading(false)
      }
    }

    loadAppointments()
  }, [])

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Doctor Dashboard</h1>
          <p>Welcome back, Dr. {user?.name || 'Doctor'}</p>
        </div>
        <Stethoscope size={32} />
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <CalendarDays size={25} />
          <h2>{appointments.length}</h2>
          <p>Total Appointments</p>
        </div>

        <div className="dashboard-card">
          <Users size={25} />
          <h2>
            {new Set(appointments.map(item => item.patientId)).size}
          </h2>
          <p>Assigned Patients</p>
        </div>

        <div className="dashboard-card">
          <Clock size={25} />
          <h2>
            {appointments.filter(item => item.status === 'Pending').length}
          </h2>
          <p>Pending Appointments</p>
        </div>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <h2>My Appointments</h2>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5">Loading appointments...</td>
                </tr>
              ) : appointments.length > 0 ? (
                appointments.map(item => (
                  <tr key={item._id}>
                    <td>{item.patientName || item.patient?.name || 'Patient'}</td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                    <td>{item.reason}</td>
                    <td>{item.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No appointments assigned yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard
