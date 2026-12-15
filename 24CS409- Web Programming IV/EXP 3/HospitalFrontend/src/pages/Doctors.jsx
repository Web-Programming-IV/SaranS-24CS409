
import { useState } from 'react'
import { Search, Plus, Trash2, X, Stethoscope } from 'lucide-react'

function Doctors() {
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [doctors, setDoctors] = useState([
    {
      id: 'D001',
      name: 'Dr. Priya Sharma',
      specialty: 'Cardiologist',
      experience: 10,
      phone: '9876543210',
      status: 'Available'
    },
    {
      id: 'D002',
      name: 'Dr. Arun Kumar',
      specialty: 'Neurologist',
      experience: 8,
      phone: '9876543211',
      status: 'Available'
    },
    {
      id: 'D003',
      name: 'Dr. Rahul',
      specialty: 'Orthopedic',
      experience: 5,
      phone: '9876543212',
      status: 'Busy'
    }
  ])

  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    experience: '',
    phone: '',
    status: 'Available'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addDoctor = (e) => {
    e.preventDefault()

    const newDoctor = {
      ...formData,
      id: `D00${doctors.length + 1}`,
      experience: Number(formData.experience)
    }

    setDoctors([...doctors, newDoctor])
    setShowForm(false)

    setFormData({
      name: '',
      specialty: '',
      experience: '',
      phone: '',
      status: 'Available'
    })
  }

  const deleteDoctor = (id) => {
    setDoctors(doctors.filter((doctor) => doctor.id !== id))
  }

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="doctors-page">
      <div className="page-heading">
        <div>
          <h1>Doctors</h1>
          <p>Manage hospital doctors and their details</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Add Doctor
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-heading">
              <h2>Add New Doctor</h2>
              <button onClick={() => setShowForm(false)}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={addDoctor} className="patient-form">
              <input
                name="name"
                placeholder="Doctor Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                name="specialty"
                placeholder="Specialty"
                value={formData.specialty}
                onChange={handleChange}
                required
              />

              <input
                name="experience"
                type="number"
                min="0"
                placeholder="Experience (Years)"
                value={formData.experience}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                placeholder="10-digit Phone Number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Available</option>
                <option>Busy</option>
                <option>On Leave</option>
              </select>

              <button type="submit" className="primary-button">
                Save Doctor
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="search-box">
        <Search size={19} />
        <input
          placeholder="Search doctors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-card">
        <div className="table-heading">
          <h2><Stethoscope size={20} /> Doctor Records</h2>
          <span>{filteredDoctors.length} Doctors</span>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Specialty</th>
                <th>Experience</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>{doctor.name}</td>
                  <td>{doctor.specialty}</td>
                  <td>{doctor.experience} Years</td>
                  <td>{doctor.phone}</td>
                  <td>
                    <span className={`status ${doctor.status.toLowerCase().replace(' ', '-')}`}>
                      {doctor.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-button"
                      onClick={() => deleteDoctor(doctor.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredDoctors.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-message">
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

