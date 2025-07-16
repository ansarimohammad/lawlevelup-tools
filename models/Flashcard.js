import mongoose from 'mongoose';

const FlashcardSchema = new mongoose.Schema(
  {
    term: {
      type: String,
      required: [true, 'Please provide a term'],
      trim: true,
    },
    definition: {
      type: String,
      required: [true, 'Please provide a definition'],
      trim: true,
    },
    category: {
      type: String,
      default: 'General',
      trim: true,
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

// Create an index for better query performance
FlashcardSchema.index({ userId: 1 });
FlashcardSchema.index({ category: 1 });
FlashcardSchema.index({ isPublic: 1 });

export default mongoose.models.Flashcard || mongoose.model('Flashcard', FlashcardSchema); 