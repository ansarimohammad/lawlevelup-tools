import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true,
  },
  options: {
    type: [String],
    required: [true, 'Options are required'],
    validate: [arr => arr.length >= 2, 'At least two options are required']
  },
  correctAnswer: {
    type: Number,
    required: [true, 'Correct answer index is required'],
    min: 0
  },
  explanation: {
    type: String,
    trim: true
  }
});

const QuizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    subject: {
      type: String,
      required: [true, 'Please provide a subject'],
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    questions: {
      type: [QuestionSchema],
      required: [true, 'Questions are required'],
      validate: [arr => arr.length > 0, 'At least one question is required']
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: String,
      required: [true, 'User ID is required'],
    },
    userName: {
      type: String,
      required: [true, 'User name is required'],
    },
  },
  { timestamps: true }
);

// Create indexes for better query performance
QuizSchema.index({ userId: 1 });
QuizSchema.index({ subject: 1 });
QuizSchema.index({ difficulty: 1 });
QuizSchema.index({ isPublic: 1 });

export default mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema); 