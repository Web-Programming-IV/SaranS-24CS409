
import mongoose from 'mongoose'

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    age: {
      type: Number,
      required: true,
      min: 0,
      max: 120
    },

    gender: {
      type: String,
      required: true,
      enum: ['Male', 'Female', 'Other']
    },

    phone: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    bloodGroup: {
      type: String,
      default: ''
    },

    disease: {
      type: String,
      required: true,
      trim: true
    },

    address: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

const Patient = mongoose.model('Patient', patientSchema)

export default Patient

