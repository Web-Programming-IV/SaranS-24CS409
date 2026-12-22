
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const managementSchema = new mongoose.Schema(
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

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      default: 'management',
    },
  },
  {
    timestamps: true,
  }
)

managementSchema.pre('save', async function () {
  if (!this.isModified('password')) return

  this.password = await bcrypt.hash(this.password, 10)
})

managementSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password)
}

const Management = mongoose.model('Management', managementSchema)

export default Management
