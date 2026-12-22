
import mongoose from 'mongoose'

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 1,
    },

    gender: {
      type: String,
      required: true,
      enum: ['Male', 'Female', 'Other'],
    },

    phone: {
      type: String,
      required: true,
    },

    bloodGroup: {
      type: String,
      required: true,
    },

    disease: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

const Patient = mongoose.model('Patient', patientSchema)

export default Patient
