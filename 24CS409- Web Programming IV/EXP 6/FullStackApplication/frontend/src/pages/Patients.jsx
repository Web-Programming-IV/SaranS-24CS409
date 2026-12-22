
import { useEffect, useState } from 'react'
import { Plus, Search, Trash2, X, Users } from 'lucide-react'
import API from '../services/api'

function Patients() {
  const [patients, setPatients] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    phone: '',
    bloodGroup: '',
    disease: '',
    address: '',
  })

  const fetchPatients = async () => {
    try {
      const response = await API.get('/patients')
      setPatients(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load patients')
    }
  }

  useEffect(() => {
    fetchPatients()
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
        gender: '',
        phone: '',
        bloodGroup: '',
        disease: '',
        address: '',
      })

      setShowForm(false)
      fetchPatients()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add patient')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this patient?')) {
      return
    }

    try {
      await API.delete(`/patients/${id}`)
      fetchPatients()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete patient')
    }
  }

  const filteredPatients = patients.filter((patient) =>
    `${patient.name} ${patient.email} ${patient.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="management-page">
      <div className="page-heading">
        <div>
          <h2>Patient Management</h2>
          <p>Manage hospital patient records.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Add Patient
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="form-card">
          <div className="form-card-heading">
            <h3>Add New Patient</h3>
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
                value={form.age}
                onChange={handleChange}
                required
              />

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <select
                name="bloodGroup"
                value={form.bloodGroup}
                onChange={handleChange}
                required
              >
                <option value="">Select Blood Group</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(
                  (group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  )
                )}
              </select>

              <input
                name="disease"
                placeholder="Disease / Health Issue"
                value={form.disease}
                onChange={handleChange}
                required
              />

              <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-button">
              Save Patient
            </button>
          </form>
        </div>
      )}

      <div className="table-card">
        <div className="table-toolbar">
          <h3><Users size={20} /> Patient Records ({patients.length})</h3>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search patients..."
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
                <th>Age</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Blood Group</th>
                <th>Disease</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <tr key={patient._id}>
                    <td>{patient.name}</td>
                    <td>{patient.email}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.phone}</td>
                    <td>{patient.bloodGroup}</td>
                    <td>{patient.disease}</td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => handleDelete(patient._id)}
                        title="Delete patient"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-table">
                    No patients found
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

export default Patients
