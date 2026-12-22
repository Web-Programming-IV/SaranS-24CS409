
import { useState } from 'react'
import { Users, Stethoscope, UserPlus, ShieldCheck } from 'lucide-react'
import API from '../api'

const Management = () => {
  const [accountType, setAccountType] = useState('doctor')
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    specialty: '',
    experience: '',
    age: '',
    gender: '',
    bloodGroup: '',
    disease: '',
    address: ''
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setSaving(true)
    setMessage('')
    setError('')

    try {
      const endpoint =
        accountType === 'doctor'
          ? '/admin/doctors'
          : '/admin/patients'

      await API.post(endpoint, form)

      setMessage(
        `${accountType === 'doctor' ? 'Doctor' : 'Patient'} account created successfully!`
      )

      setForm({
        name: '',
        email: '',
        password: '',
        phone: '',
        specialty: '',
        experience: '',
        age: '',
        gender: '',
        bloodGroup: '',
        disease: '',
        address: ''
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create account.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Management</h1>
          <p>Create and manage doctor and patient accounts.</p>
        </div>
        <ShieldCheck size={32} />
      </div>

      <div className="patient-summary">
        <Users size={25} />
        <div>
          <h2>Account Registration</h2>
          <p>Management access only</p>
        </div>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <h2>Create New Account</h2>
        </div>

        <div style={{ padding: '24px' }}>
          <div style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '24px',
            flexWrap: 'wrap'
          }}>
            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setAccountType('doctor')
                setMessage('')
                setError('')
              }}
            >
              <Stethoscope size={18} /> Doctor Account
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setAccountType('patient')
                setMessage('')
                setError('')
              }}
            >
              <UserPlus size={18} /> Patient Account
            </button>
          </div>

          <h3 style={{ marginBottom: '20px' }}>
            {accountType === 'doctor'
              ? 'Register Doctor'
              : 'Register Patient'}
          </h3>

          <form onSubmit={handleSubmit}>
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
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Login Password *</label>
                <input
                  type="password"
                  name="password"
                  minLength="8"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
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

              {accountType === 'doctor' ? (
                <>
                  <div className="form-group">
                    <label>Specialization *</label>
                    <input
                      name="specialty"
                      value={form.specialty}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Experience (Years) *</label>
                    <input
                      type="number"
                      name="experience"
                      min="0"
                      value={form.experience}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label>Age *</label>
                    <input
                      type="number"
                      name="age"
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
                </>
              )}
            </div>

            {message && (
              <p style={{ color: 'green', marginTop: '16px' }}>
                {message}
              </p>
            )}

            {error && (
              <p className="form-error">{error}</p>
            )}

            <div className="form-actions">
              <button
                type="submit"
                className="primary-button"
                disabled={saving}
              >
                {saving ? 'Creating...' : 'Create Account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Management

