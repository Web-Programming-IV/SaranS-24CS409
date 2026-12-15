
import mongoose from 'mongoose'

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    specialty: {
      type: String,
      required: true,
      trim: true
    },

    experience: {
      type: Number,
      required: true,
      min: 0
    },

    phone: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/
    },

    status: {
      type: String,
      enum: ['Available', 'Busy', 'On Leave'],
      default: 'Available'
    }
  },
  {
    timestamps: true
  }
)

const Doctor = mongoose.model('Doctor', doctorSchema)

export default Doctor

