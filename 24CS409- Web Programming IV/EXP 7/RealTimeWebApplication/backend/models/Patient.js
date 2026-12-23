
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
    },
    age: {
      type: Number,
      required: true,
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
    disease: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
)

const Patient = mongoose.model('Patient', patientSchema)

export default Patient
