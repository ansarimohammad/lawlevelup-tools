import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
    },
    // For legacy JWT auth - will be null for Clerk users
    password: {
      type: String,
    },
    role: {
      type: String,
      enum: ['admin', 'student', 'teacher'],
      default: 'student',
    },
    // For Clerk integration
    clerkId: {
      type: String,
      sparse: true, // Allows null values but enforces uniqueness when present
    },
  },
  { timestamps: true }
);

// Prevent model redefinition during hot reloading in development
export default mongoose.models.User || mongoose.model('User', UserSchema); 