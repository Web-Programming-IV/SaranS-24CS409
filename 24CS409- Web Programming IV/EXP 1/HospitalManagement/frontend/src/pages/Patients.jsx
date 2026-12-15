
import { useState, useEffect } from 'react'
import { Search, Plus, Trash2, X, Users } from 'lucide-react'
import API from '../api'

const emptyForm = {
  name: '',
  age: '',
  gender: '',
  phone: '',
  disease: '',
  email: '',
  address: '',
  bloodGroup: ''
}

const Patients = () => {
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  // Load patients from MongoDB
  const fetchPatients = async () => {
    try {
      setLoading(true)
      const response = await API.get('/patients')
      setPatients(response.data)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load patient records.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [])

  const handleChange = (e) => {
    setError('')
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Register patient in MongoDB
  const addPatient = async (e) => {
    e.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')

    try {
      const response = await API.post('/patients', {
        ...form,
        age: Number(form.age),
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim().toLowerCase()
      })

      setPatients(prev => [response.data.patient, ...prev])
      setForm(emptyForm)
      setShowForm(false)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to register patient. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  // Delete patient from MongoDB
  const deletePatient = async (id) => {
    if (!window.confirm('Are you sure you want to delete this patient?')) {
      return
    }

    try {
      await API.delete(`/patients/${id}`)
      setPatients(prev =>
        prev.filter(patient => patient._id !== id)
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete patient.'
      )
    }
  }

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(search.toLowerCase()) ||
    patient._id.toLowerCase().includes(search.toLowerCase()) ||
    patient.phone.includes(search)
  )

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <h1>Patients Management</h1>
          <p>Manage and monitor all registered patients.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setError('')
            setForm(emptyForm)
            setShowForm(true)
          }}
        >
          <Plus size={18} /> Add Patient
        </button>
      </div>

      <div className="patient-summary">
        <Users size={25} />
        <div>
          <h2>{patients.length}</h2>
          <p>Total Registered Patients</p>
        </div>
      </div>

      {showForm && (
        <div className="form-overlay">
          <div className="registration-form">

            <div className="form-header">
              <h2>Register New Patient</h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <form onSubmit={addPatient}>
              <div className="form-grid">

                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Age *</label>
                  <input
                    name="age"
                    type="number"
                    min="0"
                    max="120"
                    value={form.age}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender *</label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    name="phone"
                    type="tel"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Blood Group</label>
                  <select
                    name="bloodGroup"
                    value={form.bloodGroup}
                    onChange={handleChange}
                  >
                    <option value="">Select Blood Group</option>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(group => (
                      <option key={group}>{group}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Medical Condition *</label>
                  <input
                    name="disease"
                    value={form.disease}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                  />
                </div>

              </div>

              {error && (
                <p className="form-error">{error}</p>
              )}

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {
                    setShowForm(false)
                    setError('')
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Patient'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-card">
        <div className="table-toolbar">
          <h2>Patient Records</h2>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search patients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && !showForm && (
          <p className="form-error">{error}</p>
        )}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Condition</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7">Loading patients...</td>
                </tr>
              ) : filteredPatients.length > 0 ? (
                filteredPatients.map(patient => (
                  <tr key={patient._id}>
                    <td>{patient._id.slice(-6).toUpperCase()}</td>
                    <td>{patient.name}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.phone}</td>
                    <td>{patient.disease}</td>
                    <td>
                      <button
                        className="delete-icon"
                        onClick={() => deletePatient(patient._id)}
                        title="Delete patient"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No patients found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Patients
