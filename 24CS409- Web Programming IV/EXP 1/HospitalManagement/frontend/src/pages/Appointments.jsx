
import { useState } from 'react'
import { Search, Plus, Trash2, X, CalendarDays } from 'lucide-react'

const Appointments = () => {
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [appointments, setAppointments] = useState([
    { id: 'A001', patient: 'Rahul Kumar', doctor: 'Dr. Priya Sharma', date: '2026-12-15', time: '09:00', status: 'Confirmed' },
    { id: 'A002', patient: 'Ananya Sharma', doctor: 'Dr. Arjun Kumar', date: '2026-12-15', time: '10:30', status: 'Pending' },
    { id: 'A003', patient: 'Vikram Singh', doctor: 'Dr. Meera Patel', date: '2026-12-16', time: '11:00', status: 'Confirmed' }
  ])

  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    date: '',
    time: '',
    reason: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const addAppointment = (e) => {
    e.preventDefault()

    const newAppointment = {
      ...form,
      id: `A${String(Date.now()).slice(-5)}`,
      status: 'Pending'
    }

    setAppointments([...appointments, newAppointment])

    setForm({
      patient: '',
      doctor: '',
      date: '',
      time: '',
      reason: ''
    })

    setShowForm(false)
  }

  const deleteAppointment = (id) => {
    if (window.confirm('Delete this appointment?')) {
      setAppointments(appointments.filter(item => item.id !== id))
    }
  }

  const filteredAppointments = appointments.filter(item =>
    item.patient.toLowerCase().includes(search.toLowerCase()) ||
    item.doctor.toLowerCase().includes(search.toLowerCase()) ||
    item.id.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Appointments Management</h1>
          <p>Schedule and manage patient appointments.</p>
        </div>

        <button className="primary-button" onClick={() => setShowForm(true)}>
          <Plus size={18} /> New Appointment
        </button>
      </div>

      <div className="patient-summary">
        <CalendarDays size={25} />
        <h2>{appointments.length}</h2>
        <p>Total Appointments</p>
      </div>

      {showForm && (
        <div className="form-overlay">
          <div className="registration-form">
            <div className="form-header">
              <h2>Book New Appointment</h2>
              <button type="button" onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={addAppointment}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Patient Name *</label>
                  <input
                    name="patient"
                    value={form.patient}
                    onChange={handleChange}
                    placeholder="Enter patient name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Doctor Name *</label>
                  <select
                    name="doctor"
                    value={form.doctor}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Doctor</option>
                    <option>Dr. Priya Sharma</option>
                    <option>Dr. Arjun Kumar</option>
                    <option>Dr. Meera Patel</option>
                    <option>Dr. Ravi Singh</option>
                    <option>Dr. Anitha Rao</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Appointment Date *</label>
                  <input
                    type="date"
                    name="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Appointment Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Reason for Visit *</label>
                  <input
                    name="reason"
                    value={form.reason}
                    onChange={handleChange}
                    placeholder="Enter reason"
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  Book Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-card">
        <div className="table-toolbar">
          <h2>Appointment Records</h2>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search appointments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map(item => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.patient}</td>
                  <td>{item.doctor}</td>
                  <td>{item.date}</td>
                  <td>{item.time}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-icon"
                      onClick={() => deleteAppointment(item.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan="7">No appointments found.</td>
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
