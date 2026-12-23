
import { useEffect, useState } from 'react'
import {
  Stethoscope,
  Plus,
  Search,
  Trash2,
  X,
  Wifi,
} from 'lucide-react'

import API from '../services/api'
import socket from '../services/socket'

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '',
    qualification: '',
    availability: 'Available',
  })

  const fetchDoctors = async () => {
    try {
      const response = await API.get('/doctors')
      setDoctors(response.data)
      setError('')
    } catch (err) {
      setError('Unable to load doctors.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDoctors()

    const events = [
      'doctor-added',
      'doctor-updated',
      'doctor-deleted',
    ]

    events.forEach((event) => socket.on(event, fetchDoctors))

    return () => {
      events.forEach((event) => socket.off(event, fetchDoctors))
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
      await API.post('/doctors', {
        ...form,
        experience: Number(form.experience),
      })

      setForm({
        name: '',
        email: '',
        phone: '',
        specialization: '',
        experience: '',
        qualification: '',
        availability: 'Available',
      })

      setShowForm(false)
      fetchDoctors()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add doctor.')
    }
  }

  const deleteDoctor = async (id) => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) {
      return
    }

    try {
      await API.delete(`/doctors/${id}`)
      fetchDoctors()
    } catch (err) {
      setError('Unable to delete doctor.')
    }
  }

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.name} ${doctor.specialization} ${doctor.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="management-page">
      <div className="page-header">
        <div>
          <h1>
            <Stethoscope size={26} />
            Doctor Management
          </h1>
          <p>Manage doctors and their availability in real time.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Add Doctor
        </button>
      </div>

      <div className="search-box">
        <Search size={19} />
        <input
          placeholder="Search doctors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-panel">
          <div className="form-heading">
            <h2>Add New Doctor</h2>
            <button onClick={() => setShowForm(false)}>
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="management-form">
            <input
              name="name"
              placeholder="Doctor Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              name="specialization"
              placeholder="Specialization"
              value={form.specialization}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="experience"
              placeholder="Experience (Years)"
              min="0"
              value={form.experience}
              onChange={handleChange}
              required
            />

            <input
              name="qualification"
              placeholder="Qualification"
              value={form.qualification}
              onChange={handleChange}
              required
            />

            <select
              name="availability"
              value={form.availability}
              onChange={handleChange}
            >
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>

            <button type="submit" className="primary-button">
              Save Doctor
            </button>
          </form>
        </div>
      )}

      <div className="table-panel">
        <h2>Doctor Records ({filteredDoctors.length})</h2>

        {loading ? (
          <p>Loading doctors...</p>
        ) : filteredDoctors.length === 0 ? (
          <p>No doctors found.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Email</th>
                  <th>Experience</th>
                  <th>Availability</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredDoctors.map((doctor) => (
                  <tr key={doctor._id}>
                    <td>{doctor.name}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.email}</td>
                    <td>{doctor.experience} years</td>
                    <td>
                      <span className={`availability ${doctor.availability === 'Available' ? 'available' : 'unavailable'}`}>
                        <Wifi size={14} />
                        {doctor.availability}
                      </span>
                    </td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => deleteDoctor(doctor._id)}
                        title="Delete doctor"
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

export default Doctors
