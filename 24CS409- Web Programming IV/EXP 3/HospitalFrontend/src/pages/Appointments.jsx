
import { useState } from 'react'
import { Search, Plus, Trash2, X, CalendarDays } from 'lucide-react'

function Appointments() {
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [appointments, setAppointments] = useState([
    {
      id: 'A001',
      patient: 'Arun Kumar',
      doctor: 'Dr. Priya Sharma',
      date: '2026-12-16',
      time: '10:00 AM',
      reason: 'Heart Checkup',
      status: 'Confirmed'
    },
    {
      id: 'A002',
      patient: 'Priya Devi',
      doctor: 'Dr. Arun Kumar',
      date: '2026-12-16',
      time: '11:30 AM',
      reason: 'Headache',
      status: 'Pending'
    },
    {
      id: 'A003',
      patient: 'Rahul Kumar',
      doctor: 'Dr. Priya Sharma',
      date: '2026-12-17',
      time: '02:00 PM',
      reason: 'Regular Checkup',
      status: 'Confirmed'
    }
  ])

  const [formData, setFormData] = useState({
    patient: '',
    doctor: '',
    date: '',
    time: '',
    reason: '',
    status: 'Pending'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addAppointment = (e) => {
    e.preventDefault()

    const newAppointment = {
      ...formData,
      id: `A00${appointments.length + 1}`,
      time: new Date(`2000-01-01T${formData.time}`).toLocaleTimeString(
        'en-US',
        { hour: '2-digit', minute: '2-digit' }
      )
    }

    setAppointments([...appointments, newAppointment])
    setShowForm(false)

    setFormData({
      patient: '',
      doctor: '',
      date: '',
      time: '',
      reason: '',
      status: 'Pending'
    })
  }

  const deleteAppointment = (id) => {
    setAppointments(
      appointments.filter((appointment) => appointment.id !== id)
    )
  }

  const filteredAppointments = appointments.filter((appointment) =>
    appointment.patient.toLowerCase().includes(search.toLowerCase()) ||
    appointment.doctor.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="appointments-page">
      <div className="page-heading">
        <div>
          <h1>Appointments</h1>
          <p>Manage hospital appointments</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Add Appointment
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-heading">
              <h2>New Appointment</h2>
              <button onClick={() => setShowForm(false)}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={addAppointment} className="patient-form">
              <input
                name="patient"
                placeholder="Patient Name"
                value={formData.patient}
                onChange={handleChange}
                required
              />

              <input
                name="doctor"
                placeholder="Doctor Name"
                value={formData.doctor}
                onChange={handleChange}
                required
              />

              <input
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

              <input
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                required
              />

              <input
                name="reason"
                placeholder="Appointment Reason"
                value={formData.reason}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>

              <button type="submit" className="primary-button">
                Save Appointment
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="search-box">
        <Search size={19} />
        <input
          placeholder="Search by patient or doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-card">
        <div className="table-heading">
          <h2><CalendarDays size={20} /> Appointment Records</h2>
          <span>{filteredAppointments.length} Appointments</span>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.patient}</td>
                  <td>{appointment.doctor}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>{appointment.reason}</td>
                  <td>
                    <span className={`status ${appointment.status.toLowerCase()}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-button"
                      onClick={() => deleteAppointment(appointment.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-message">
                    No appointments found.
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

export default Appointments
