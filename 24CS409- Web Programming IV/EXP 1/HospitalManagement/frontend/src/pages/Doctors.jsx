
import { useState } from 'react'
import { Search, Plus, Trash2, X, Stethoscope } from 'lucide-react'

const initialDoctors = [
  {
    id: 'D001',
    name: 'Dr. Priya Sharma',
    specialty: 'Cardiologist',
    experience: '10 Years',
    phone: '9876543210',
    email: '',
    status: 'Available'
  },
  {
    id: 'D002',
    name: 'Dr. Arjun Kumar',
    specialty: 'Neurologist',
    experience: '8 Years',
    phone: '9876543211',
    email: '',
    status: 'Available'
  },
  {
    id: 'D003',
    name: 'Dr. Meera Patel',
    specialty: 'Dermatologist',
    experience: '6 Years',
    phone: '9876543212',
    email: '',
    status: 'Busy'
  },
  {
    id: 'D004',
    name: 'Dr. Ravi Singh',
    specialty: 'Orthopedic',
    experience: '12 Years',
    phone: '9876543213',
    email: '',
    status: 'Available'
  }
]

const emptyForm = {
  name: '',
  specialty: '',
  experience: '',
  phone: '',
  email: '',
  status: 'Available'
}

const Doctors = () => {
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [doctors, setDoctors] = useState(initialDoctors)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  // Handle form input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  // Add new doctor with duplicate checking
  const addDoctor = (e) => {
    e.preventDefault()
    setError('')

    const phone = form.phone.trim()
    const email = form.email.trim().toLowerCase()

    // Check duplicate phone number
    const duplicatePhone = doctors.some(
      doctor => doctor.phone === phone
    )

    // Check duplicate email
    const duplicateEmail = email && doctors.some(
      doctor => doctor.email?.toLowerCase() === email
    )

    if (duplicatePhone) {
      setError('This phone number is already registered.')
      return
    }

    if (duplicateEmail) {
      setError('This email address is already registered.')
      return
    }

    // Create new doctor
    const newDoctor = {
      ...form,
      name: form.name.trim(),
      phone,
      email,
      id: `D${Date.now()}`,
      experience: `${form.experience} Years`
    }

    setDoctors(previous => [...previous, newDoctor])

    setForm(emptyForm)
    setShowForm(false)
    setError('')
  }

  // Delete doctor
  const deleteDoctor = (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      setDoctors(previous =>
        previous.filter(doctor => doctor.id !== id)
      )
    }
  }

  // Search doctors
  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(search.toLowerCase()) ||
    doctor.phone.includes(search)
  )

  return (
    <div className="page-container">

      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <h1>Doctors Management</h1>
          <p>Manage hospital doctors and their availability.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setError('')
            setShowForm(true)
          }}
        >
          <Plus size={18} />
          Add Doctor
        </button>
      </div>

      {/* Doctor Summary */}
      <div className="patient-summary">
        <Stethoscope size={25} />
        <h2>{doctors.length}</h2>
        <p>Total Registered Doctors</p>
      </div>

      {/* Add Doctor Form */}
      {showForm && (
        <div className="form-overlay">
          <div className="registration-form">

            <div className="form-header">
              <h2>Register New Doctor</h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <form onSubmit={addDoctor}>

              <div className="form-grid">

                <div className="form-group">
                  <label>Doctor Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter doctor name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Specialization *</label>
                  <select
                    name="specialty"
                    value={form.specialty}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Specialization</option>
                    <option>Cardiologist</option>
                    <option>Neurologist</option>
                    <option>Dermatologist</option>
                    <option>Orthopedic</option>
                    <option>Pediatrician</option>
                    <option>General Physician</option>
                    <option>Gynecologist</option>
                    <option>Dentist</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Experience (Years) *</label>
                  <input
                    type="number"
                    name="experience"
                    min="0"
                    max="60"
                    value={form.experience}
                    onChange={handleChange}
                    placeholder="Enter experience"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="doctor@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Availability</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option>Available</option>
                    <option>Busy</option>
                  </select>
                </div>

              </div>

              {/* Error Message */}
              {error && (
                <p className="form-error">
                  {error}
                </p>
              )}

              <div className="form-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Save Doctor
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* Doctor Records */}
      <div className="table-card">

        <div className="table-toolbar">
          <h2>Doctor Records</h2>

          <div className="search-box">
            <Search size={18} />

            <input
              placeholder="Search doctors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table>

            <thead>
              <tr>
                <th>Doctor ID</th>
                <th>Name</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredDoctors.map(doctor => (
                <tr key={doctor.id}>

                  <td>{doctor.id}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.specialty}</td>
                  <td>{doctor.experience}</td>
                  <td>{doctor.phone}</td>

                  <td>
                    <span className={`status ${doctor.status.toLowerCase()}`}>
                      {doctor.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="delete-icon"
                      onClick={() => deleteDoctor(doctor.id)}
                      title="Delete doctor"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>

                </tr>
              ))}

              {filteredDoctors.length === 0 && (
                <tr>
                  <td colSpan="7">
                    No doctors found.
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
