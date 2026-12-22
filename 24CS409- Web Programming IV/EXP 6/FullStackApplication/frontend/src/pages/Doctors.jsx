
import { useEffect, useState } from 'react'
import { Plus, Search, Trash2, X, Stethoscope } from 'lucide-react'
import API from '../services/api'

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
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
      setError(err.response?.data?.message || 'Failed to load doctors')
    }
  }

  useEffect(() => {
    fetchDoctors()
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
      setError(err.response?.data?.message || 'Failed to add doctor')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) {
      return
    }

    try {
      await API.delete(`/doctors/${id}`)
      fetchDoctors()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete doctor')
    }
  }

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.name} ${doctor.email} ${doctor.specialization}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="management-page">
      <div className="page-heading">
        <div>
          <h2>Doctor Management</h2>
          <p>Manage hospital doctors and their information.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Add Doctor
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-card">
          <div className="form-card-heading">
            <h3>Add New Doctor</h3>
            <button
              className="close-button"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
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
            </div>

            <button type="submit" className="primary-button">
              Save Doctor
            </button>
          </form>
        </div>
      )}

      <div className="table-card">
        <div className="table-toolbar">
          <h3><Stethoscope size={20} /> Doctor Records ({doctors.length})</h3>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search doctors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Qualification</th>
                <th>Availability</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDoctors.length > 0 ? (
                filteredDoctors.map((doctor) => (
                  <tr key={doctor._id}>
                    <td>{doctor.name}</td>
                    <td>{doctor.email}</td>
                    <td>{doctor.phone}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.experience} years</td>
                    <td>{doctor.qualification}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          doctor.availability === 'Available'
                            ? 'approved'
                            : 'cancelled'
                        }`}
                      >
                        {doctor.availability}
                      </span>
                    </td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => handleDelete(doctor._id)}
                        title="Delete doctor"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-table">
                    No doctors found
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

export default Doctors
