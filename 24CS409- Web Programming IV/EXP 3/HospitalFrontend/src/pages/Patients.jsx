
import { useEffect, useState } from 'react'
import { Search, Plus, Trash2, X, Users } from 'lucide-react'
import API from '../services/api'

function Patients() {
  const [patients, setPatients] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    phone: '',
    email: '',
    bloodGroup: '',
    disease: '',
    address: ''
  })

  const fetchPatients = async () => {
    try {
      const response = await API.get('/patients')
      setPatients(response.data.data)
    } catch (error) {
      console.error('Error fetching patients:', error)
      alert('Unable to load patients. Check whether the backend is running.')
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addPatient = async (e) => {
    e.preventDefault()

    try {
      await API.post('/patients', {
        ...formData,
        age: Number(formData.age)
      })

      alert('Patient added successfully!')
      setShowForm(false)

      setFormData({
        name: '',
        age: '',
        gender: 'Male',
        phone: '',
        email: '',
        bloodGroup: '',
        disease: '',
        address: ''
      })

      fetchPatients()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to add patient')
    }
  }

  const deletePatient = async (id) => {
    if (!window.confirm('Are you sure you want to delete this patient?')) {
      return
    }

    try {
      await API.delete(`/patients/${id}`)
      alert('Patient deleted successfully!')
      fetchPatients()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to delete patient')
    }
  }

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase()) ||
    patient.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="patients-page">
      <div className="page-heading">
        <div>
          <h1>Patients</h1>
          <p>Manage hospital patient records</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Add Patient
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-heading">
              <h2>Add New Patient</h2>
              <button onClick={() => setShowForm(false)}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={addPatient} className="patient-form">
              <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
              <input name="age" type="number" min="0" max="120" placeholder="Age" value={formData.age} onChange={handleChange} required />

              <select name="gender" value={formData.gender} onChange={handleChange}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>

              <input name="phone" placeholder="10-digit Phone Number" value={formData.phone} onChange={handleChange} pattern="[0-9]{10}" required />
              <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
              <input name="bloodGroup" placeholder="Blood Group" value={formData.bloodGroup} onChange={handleChange} />
              <input name="disease" placeholder="Disease" value={formData.disease} onChange={handleChange} required />
              <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />

              <button type="submit" className="primary-button">
                Save Patient
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="search-box">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search patients by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-card">
        <div className="table-heading">
          <h2><Users size={20} /> Patient Records</h2>
          <span>{filteredPatients.length} Patients</span>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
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
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.disease}</td>
                  <td>
                    <button
                      className="delete-button"
                      onClick={() => deletePatient(patient._id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-message">
                    No patients found.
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
