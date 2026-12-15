
import { useState } from 'react'

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: '', 
    password: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState({})
const [success, setSuccess] = useState('')
  
const handleChange = (e) => {
  const { name, value } = e.target

  setFormData({
    ...formData,
    [name]: value,
  })

  setErrors({
    ...errors,
    [name]: '',
  })

  setSuccess('')
}


  const validateForm = () => {
    const newErrors = {}

    
if (!formData.name.trim()) {
  newErrors.name = 'Name is required'
} else if (formData.name.trim().length < 3) {
  newErrors.name = 'Name must contain at least 3 characters'
}


   
if (!formData.email.trim()) {
  newErrors.email = 'Email is required'
} else if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
) {
  newErrors.email = 'Enter a valid email address'
}


    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number'
    }
if (!formData.gender) {
  newErrors.gender = 'Please select your gender'
}
    
if (formData.password.length < 8) {
  newErrors.password = 'Password must contain at least 8 characters'
} else if (!/[0-9]/.test(formData.password)) {
  newErrors.password = 'Password must contain at least one number'
}


    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  
const handleSubmit = (e) => {
  e.preventDefault()

  setSuccess('')

  if (validateForm()) {
    setSuccess('Registration completed successfully!')

    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    })

    setErrors({})
  }
}


  return (
    <div>
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>
       <input
  type="text"
  name="name"
  placeholder="Enter your name"
  value={formData.name}
  onChange={handleChange}
  maxLength={50}
  required
/>
        <p>{errors.name}</p>

<p>
  Characters: {formData.name.length}/50
</p>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        <p>{errors.email}</p>

        
<input
  type="tel"
  name="phone"
  placeholder="Enter your phone number"
  value={formData.phone}
  onChange={handleChange}
  maxLength={10}
  pattern="[0-9]{10}"
  required
/>

        <p>{errors.phone}</p>:

<select
  name="gender"
  value={formData.gender}
  onChange={handleChange}
  required
>
  <option value="">Select Gender</option>
  <option value="Male">Male</option>
  <option value="Female">Female</option>
  <option value="Other">Other</option>
</select>

<p>{errors.gender}</p>


        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
        />
        <p>{errors.password}</p>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        <p>{errors.confirmPassword}</p>

        <button type="submit">Register</button>
        {success && (
  <p style={{ color: 'green' }}>
    {success}
  </p>
)}
      </form>
    </div>
  )
}

export default RegistrationForm
