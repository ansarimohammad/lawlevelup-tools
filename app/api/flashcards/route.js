import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Flashcard from '@/models/Flashcard';
import { getAuth } from '@clerk/nextjs/server';
import { verifyJWT } from '@/lib/auth/utils';

// Get all flashcards - returns public flashcards and user's private flashcards
export async function GET(request) {
  try {
    // Get authentication information
    const auth = getAuth(request);
    const userId = auth.userId;
    let customUserId = null;

    // Check for JWT token in cookies for custom authentication
    const authHeader = request.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      const decoded = verifyJWT(token);
      if (decoded) {
        customUserId = decoded.userId;
      }
    }

    // Connect to database
    await connectToDatabase();

    // Build query - get public flashcards and user's own flashcards
    const query = { $or: [{ isPublic: true }] };

    // If user is authenticated, include their private flashcards
    if (userId || customUserId) {
      query.$or.push({ userId: userId || customUserId });
    }

    // Get flashcards from database
    const flashcards = await Flashcard.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ flashcards });
  } catch (error) {
    console.error('Error fetching flashcards:', error);
    return NextResponse.json(
      { message: 'Error fetching flashcards' },
      { status: 500 }
    );
  }
}

// Create a new flashcard
export async function POST(request) {
  try {
    // Get authentication information
    const auth = getAuth(request);
    let userId = auth.userId;
    let userName = '';

    // Check for JWT token in cookies for custom authentication
    const authHeader = request.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      const decoded = verifyJWT(token);
      if (decoded) {
        userId = decoded.userId;
        userName = decoded.name || 'User';
      }
    } else if (userId) {
      // If using Clerk, get the user's name
      const user = auth.user;
      userName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : 'Clerk User';
    }

    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json(
        { message: 'Unauthorized. Please sign in to create flashcards' },
        { status: 401 }
      );
    }

    // Get flashcard data from request
    const { term, definition, category, isPublic } = await request.json();

    // Validate required fields
    if (!term || !definition) {
      return NextResponse.json(
        { message: 'Term and definition are required' },
        { status: 400 }
      );
    }

    // Connect to database
    await connectToDatabase();

    // Create new flashcard
    const newFlashcard = new Flashcard({
      term,
      definition,
      category: category || 'General',
      isPublic: isPublic || false,
      userId,
      userName,
    });

    // Save to database
    await newFlashcard.save();

    return NextResponse.json(
      {
        message: 'Flashcard created successfully',
        flashcard: newFlashcard,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating flashcard:', error);
    return NextResponse.json(
      { message: 'Error creating flashcard' },
      { status: 500 }
    );
  }
} 