
import { useEffect, useState } from 'react'
import { Users, Plus, Search, Trash2, X } from 'lucide-react'
import API from '../services/api'
import socket from '../services/socket'

function Patients() {
  const [patients, setPatients] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    age: '',
    gender: 'Male',
    phone: '',
    disease: '',
  })

  const fetchPatients = async () => {
    try {
      const response = await API.get('/patients')
      setPatients(response.data)
      setError('')
    } catch (err) {
      setError('Unable to load patients.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPatients()

    const events = [
      'patient-added',
      'patient-updated',
      'patient-deleted',
    ]

    events.forEach((event) => socket.on(event, fetchPatients))

    return () => {
      events.forEach((event) => socket.off(event, fetchPatients))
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
      await API.post('/patients', {
        ...form,
        age: Number(form.age),
      })

      setForm({
        name: '',
        email: '',
        age: '',
        gender: 'Male',
        phone: '',
        disease: '',
      })

      setShowForm(false)
      fetchPatients()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add patient.')
    }
  }

  const deletePatient = async (id) => {
    if (!window.confirm('Are you sure you want to delete this patient?')) {
      return
    }

    try {
      await API.delete(`/patients/${id}`)
      fetchPatients()
    } catch (err) {
      setError('Unable to delete patient.')
    }
  }

  const filteredPatients = patients.filter((patient) =>
    `${patient.name} ${patient.email} ${patient.disease}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="management-page">
      <div className="page-header">
        <div>
          <h1><Users size={26} /> Patient Management</h1>
          <p>Manage hospital patient records in real time.</p>
        </div>

        <button className="primary-button" onClick={() => setShowForm(true)}>
          <Plus size={18} /> Add Patient
        </button>
      </div>

      <div className="search-box">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search patients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-panel">
          <div className="form-heading">
            <h2>Add New Patient</h2>
            <button onClick={() => setShowForm(false)}><X /></button>
          </div>

          <form onSubmit={handleSubmit} className="management-form">
            <input
              name="name"
              placeholder="Patient Name"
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
              type="number"
              name="age"
              placeholder="Age"
              min="1"
              max="120"
              value={form.age}
              onChange={handleChange}
              required
            />

            <select name="gender" value={form.gender} onChange={handleChange}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              name="disease"
              placeholder="Disease / Condition"
              value={form.disease}
              onChange={handleChange}
              required
            />

            <button type="submit" className="primary-button">
              Save Patient
            </button>
          </form>
        </div>
      )}

      <div className="table-panel">
        <h2>Patient Records ({filteredPatients.length})</h2>

        {loading ? (
          <p>Loading patients...</p>
        ) : filteredPatients.length === 0 ? (
          <p>No patients found.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Phone</th>
                  <th>Disease</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient._id}>
                    <td>{patient.name}</td>
                    <td>{patient.email}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.phone}</td>
                    <td>{patient.disease}</td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => deletePatient(patient._id)}
                        title="Delete patient"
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

export default Patients

