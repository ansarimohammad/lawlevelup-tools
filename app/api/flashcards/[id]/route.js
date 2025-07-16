import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Flashcard from '@/models/Flashcard';
import { getAuth } from '@clerk/nextjs/server';
import { verifyJWT } from '@/lib/auth/utils';

// Get a single flashcard by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;
    
    if (!id) {
      return NextResponse.json(
        { message: 'Flashcard ID is required' },
        { status: 400 }
      );
    }
    
    await connectToDatabase();
    
    const flashcard = await Flashcard.findById(id);
    
    if (!flashcard) {
      return NextResponse.json(
        { message: 'Flashcard not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ flashcard });
  } catch (error) {
    console.error('Error fetching flashcard:', error);
    return NextResponse.json(
      { message: 'Error fetching flashcard' },
      { status: 500 }
    );
  }
}

// Update a flashcard
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    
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
        { message: 'Unauthorized. Please sign in to update flashcards' },
        { status: 401 }
      );
    }
    
    if (!id) {
      return NextResponse.json(
        { message: 'Flashcard ID is required' },
        { status: 400 }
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
    
    await connectToDatabase();
    
    // Find the flashcard
    const flashcard = await Flashcard.findById(id);
    
    if (!flashcard) {
      return NextResponse.json(
        { message: 'Flashcard not found' },
        { status: 404 }
      );
    }
    
    // Check if user owns this flashcard
    if (flashcard.userId !== userId) {
      return NextResponse.json(
        { message: 'Unauthorized. You can only update your own flashcards' },
        { status: 403 }
      );
    }
    
    // Update flashcard
    flashcard.term = term;
    flashcard.definition = definition;
    flashcard.category = category || flashcard.category;
    flashcard.isPublic = isPublic !== undefined ? isPublic : flashcard.isPublic;
    
    // Save to database
    await flashcard.save();
    
    return NextResponse.json({ 
      message: 'Flashcard updated successfully',
      flashcard 
    });
  } catch (error) {
    console.error('Error updating flashcard:', error);
    return NextResponse.json(
      { message: 'Error updating flashcard' },
      { status: 500 }
    );
  }
}

// Delete a flashcard
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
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
        { message: 'Unauthorized. Please sign in to delete flashcards' },
        { status: 401 }
      );
    }
    
    if (!id) {
      return NextResponse.json(
        { message: 'Flashcard ID is required' },
        { status: 400 }
      );
    }
    
    await connectToDatabase();
    
    // Find the flashcard
    const flashcard = await Flashcard.findById(id);
    
    if (!flashcard) {
      return NextResponse.json(
        { message: 'Flashcard not found' },
        { status: 404 }
      );
    }
    
    // Check if user owns this flashcard
    if (flashcard.userId !== userId) {
      return NextResponse.json(
        { message: 'Unauthorized. You can only delete your own flashcards' },
        { status: 403 }
      );
    }
    
    // Delete the flashcard
    await Flashcard.findByIdAndDelete(id);
    
    return NextResponse.json({ message: 'Flashcard deleted successfully' });
  } catch (error) {
    console.error('Error deleting flashcard:', error);
    return NextResponse.json(
      { message: 'Error deleting flashcard' },
      { status: 500 }
    );
  }
} 