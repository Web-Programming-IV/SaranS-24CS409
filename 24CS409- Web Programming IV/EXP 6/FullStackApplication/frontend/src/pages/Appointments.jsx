
import { useEffect, useState } from 'react'
import { Plus, Search, Trash2, X, CalendarDays } from 'lucide-react'
import API from '../services/api'

function Appointments() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
  })

  const fetchData = async () => {
    try {
      const [appointmentRes, patientRes, doctorRes] = await Promise.all([
        API.get('/appointments'),
        API.get('/patients'),
        API.get('/doctors'),
      ])

      setAppointments(appointmentRes.data)
      setPatients(patientRes.data)
      setDoctors(doctorRes.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load data')
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await API.post('/appointments', form)

      setForm({
        patient: '',
        doctor: '',
        appointmentDate: '',
        appointmentTime: '',
        reason: '',
      })

      setShowForm(false)
      fetchData()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to book appointment'
      )
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) {
      return
    }

    try {
      await API.delete(`/appointments/${id}`)
      fetchData()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete appointment')
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/appointments/${id}`, { status })
      fetchData()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status')
    }
  }

  const filteredAppointments = appointments.filter((appointment) => {
    const patientName = appointment.patient?.name || ''
    const doctorName = appointment.doctor?.name || ''

    return `${patientName} ${doctorName} ${appointment.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  })

  return (
    <div className="management-page">
      <div className="page-heading">
        <div>
          <h2>Appointment Management</h2>
          <p>Schedule and manage patient appointments.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Book Appointment
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-card">
          <div className="form-card-heading">
            <h3>Book New Appointment</h3>
            <button
              className="close-button"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <select
                name="patient"
                value={form.patient}
                onChange={handleChange}
                required
              >
                <option value="">Select Patient</option>
                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>
                    {patient.name}
                  </option>
                ))}
              </select>

              <select
                name="doctor"
                value={form.doctor}
                onChange={handleChange}
                required
              >
                <option value="">Select Doctor</option>
                {doctors
                  .filter((doctor) => doctor.availability === 'Available')
                  .map((doctor) => (
                    <option key={doctor._id} value={doctor._id}>
                      {doctor.name} - {doctor.specialization}
                    </option>
                  ))}
              </select>

              <input
                type="date"
                name="appointmentDate"
                min={new Date().toISOString().split('T')[0]}
                value={form.appointmentDate}
                onChange={handleChange}
                required
              />

              <input
                type="time"
                name="appointmentTime"
                value={form.appointmentTime}
                onChange={handleChange}
                required
              />

              <input
                name="reason"
                placeholder="Reason for Appointment"
                value={form.reason}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-button">
              Confirm Appointment
            </button>
          </form>
        </div>
      )}

      <div className="table-card">
        <div className="table-toolbar">
          <h3>
            <CalendarDays size={20} />
            Appointment Records ({appointments.length})
          </h3>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search appointments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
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
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>{appointment.patient?.name || 'Unknown'}</td>
                    <td>{appointment.doctor?.name || 'Unknown'}</td>
                    <td>
                      {appointment.doctor?.specialization || '-'}
                    </td>
                    <td>
                      {new Date(
                        appointment.appointmentDate
                      ).toLocaleDateString()}
                    </td>
                    <td>{appointment.appointmentTime}</td>
                    <td>{appointment.reason}</td>
                    <td>
                      <select
                        className="status-select"
                        value={appointment.status}
                        onChange={(e) =>
                          handleStatusChange(
                            appointment._id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => handleDelete(appointment._id)}
                        title="Delete appointment"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-table">
                    No appointments found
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
