import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables from .env.local if exists
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

// Check for MongoDB URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/LLU-Tools';

// Define Flashcard schema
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
      default: true,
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

// Create model
const Flashcard = mongoose.models.Flashcard || mongoose.model('Flashcard', FlashcardSchema);

// Sample flashcards data
const flashcardsData = [
  {
    term: "Habeas Corpus",
    definition: "A writ requiring a person to be brought before a judge or court, especially to investigate the lawfulness of their detention.",
    category: "Constitutional Law",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Stare Decisis",
    definition: "A legal principle by which courts are obliged to follow historical cases when making a ruling on a similar case.",
    category: "Legal Principles",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Res Judicata",
    definition: "A matter that has been adjudicated by a competent court and may not be pursued further by the same parties.",
    category: "Civil Procedure",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Mens Rea",
    definition: "The intention or knowledge of wrongdoing that constitutes part of a crime, as opposed to the action or conduct of the accused.",
    category: "Criminal Law",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Actus Reus",
    definition: "The action or conduct that is a constituent element of a crime, as opposed to the mental state of the accused.",
    category: "Criminal Law",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Force Majeure",
    definition: "Unforeseeable circumstances that prevent someone from fulfilling a contract.",
    category: "Contracts",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Negligence",
    definition: "Failure to take proper care in doing something, particularly as it relates to one's legal duty.",
    category: "Torts",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Consideration",
    definition: "Something of value given by both parties to a contract that induces them to enter into the agreement.",
    category: "Contracts",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Fee Simple",
    definition: "Absolute ownership of real property with freedom to dispose of it at will.",
    category: "Property Law",
    isPublic: true,
    userId: "system",
    userName: "System"
  },
  {
    term: "Affidavit",
    definition: "A written statement confirmed by oath or affirmation, for use as evidence in court.",
    category: "Legal Procedures",
    isPublic: true,
    userId: "system",
    userName: "System"
  }
];

// Connect to MongoDB
console.log(`Connecting to MongoDB at: ${MONGODB_URI}`);

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Delete existing system flashcards
    console.log('Deleting existing system flashcards...');
    await Flashcard.deleteMany({ userId: 'system' });
    
    // Insert new flashcards
    console.log('Inserting new flashcards...');
    const result = await Flashcard.insertMany(flashcardsData);
    
    console.log(`Successfully seeded ${result.length} flashcards.`);
    
    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Error seeding database:', err);
    process.exit(1);
  }); 