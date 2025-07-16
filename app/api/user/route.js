import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Flashcard from '@/models/Flashcard';
import { getAuth } from '@clerk/nextjs/server';
import { verifyJWT } from '@/lib/auth/utils';

// Get all flashcards created by the current user
export async function GET(request) {
  try {
    // Get authentication information
    const auth = getAuth(request);
    let userId = auth.userId;
    
    // Check for JWT token for custom authentication
    const authHeader = request.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      const decoded = verifyJWT(token);
      if (decoded) {
        userId = decoded.userId;
      }
    }
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json(
        { message: 'Unauthorized. Please sign in to view your flashcards' },
        { status: 401 }
      );
    }
    
    await connectToDatabase();
    
    // Get all flashcards created by this user
    const flashcards = await Flashcard.find({ userId }).sort({ createdAt: -1 });
    
    return NextResponse.json({ flashcards });
  } catch (error) {
    console.error('Error fetching user flashcards:', error);
    return NextResponse.json(
      { message: 'Error fetching flashcards' },
      { status: 500 }
    );
  }
} 