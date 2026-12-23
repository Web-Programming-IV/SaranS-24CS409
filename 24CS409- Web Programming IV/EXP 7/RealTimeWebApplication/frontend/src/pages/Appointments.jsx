
import { useEffect, useState } from 'react'
import {
  CalendarDays,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'

import API from '../services/api'
import socket from '../services/socket'

function Appointments() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
  })

  const fetchAppointments = async () => {
    try {
      const response = await API.get('/appointments')
      setAppointments(response.data)
      setError('')
    } catch (err) {
      setError('Unable to load appointments.')
    } finally {
      setLoading(false)
    }
  }

  const fetchOptions = async () => {
    try {
      const [patientRes, doctorRes] = await Promise.all([
        API.get('/patients'),
        API.get('/doctors'),
      ])

      setPatients(patientRes.data)
      setDoctors(doctorRes.data)
    } catch (err) {
      setError('Unable to load patients or doctors.')
    }
  }

  useEffect(() => {
    fetchAppointments()
    fetchOptions()

    const events = [
      'appointment-added',
      'appointment-updated',
      'appointment-deleted',
    ]

    events.forEach((event) => socket.on(event, fetchAppointments))

    return () => {
      events.forEach((event) => socket.off(event, fetchAppointments))
    }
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
      fetchAppointments()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create appointment.')
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/appointments/${id}`, { status })
      fetchAppointments()
    } catch (err) {
      setError('Unable to update appointment status.')
    }
  }

  const deleteAppointment = async (id) => {
    if (!window.confirm('Delete this appointment?')) return

    try {
      await API.delete(`/appointments/${id}`)
      fetchAppointments()
    } catch (err) {
      setError('Unable to delete appointment.')
    }
  }

  const filteredAppointments = appointments.filter((appointment) => {
    const searchText = [
      appointment.patient?.name,
      appointment.doctor?.name,
      appointment.status,
      appointment.reason,
    ].join(' ').toLowerCase()

    return searchText.includes(search.toLowerCase())
  })

  return (
    <div className="management-page">
      <div className="page-header">
        <div>
          <h1>
            <CalendarDays size={26} />
            Appointment Management
          </h1>
          <p>Schedule and monitor hospital appointments in real time.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> New Appointment
        </button>
      </div>

      <div className="search-box">
        <Search size={19} />
        <input
          placeholder="Search appointments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-panel">
          <div className="form-heading">
            <h2>Schedule Appointment</h2>
            <button onClick={() => setShowForm(false)}>
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="management-form">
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
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name} ({doctor.specialization})
                </option>
              ))}
            </select>

            <input
              type="date"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              min={new Date().toLocaleDateString('en-CA')}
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
              placeholder="Appointment Reason"
              value={form.reason}
              onChange={handleChange}
              required
            />

            <button type="submit" className="primary-button">
              Create Appointment
            </button>
          </form>
        </div>
      )}

      <div className="table-panel">
        <h2>Appointment Records ({filteredAppointments.length})</h2>

        {loading ? (
          <p>Loading appointments...</p>
        ) : filteredAppointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <div className="table-container">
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
                  <tr key={appointment._id}>
                    <td>{appointment.patient?.name || 'Unknown'}</td>
                    <td>{appointment.doctor?.name || 'Unknown'}</td>
                    <td>
                      {new Date(appointment.appointmentDate).toLocaleDateString()}
                    </td>
                    <td>{appointment.appointmentTime}</td>
                    <td>{appointment.reason}</td>
                    <td>
                      <select
                        className={`status-select ${appointment.status.toLowerCase()}`}
                        value={appointment.status}
                        onChange={(e) =>
                          updateStatus(appointment._id, e.target.value)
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
                        onClick={() => deleteAppointment(appointment._id)}
                        title="Delete appointment"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Appointments
