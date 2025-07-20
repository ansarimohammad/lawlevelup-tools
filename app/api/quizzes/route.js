import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Quiz from '@/models/Quiz';
import { getAuth } from '@clerk/nextjs/server';
import { verifyJWT } from '@/lib/auth/utils';

// Get all quizzes - returns public quizzes and user's private quizzes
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

    // Parse URL search parameters for filtering
    const { searchParams } = new URL(request.url);
    const subject = searchParams.get('subject');
    const difficulty = searchParams.get('difficulty');
    
    // Build query - get public quizzes and user's own quizzes
    const query = { $or: [{ isPublic: true }] };

    // If user is authenticated, include their private quizzes
    if (userId || customUserId) {
      query.$or.push({ userId: userId || customUserId });
    }

    // Add filters if provided
    if (subject) {
      query.subject = subject;
    }
    
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Get quizzes from database
    const quizzes = await Quiz.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ quizzes });
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    return NextResponse.json(
      { message: 'Error fetching quizzes' },
      { status: 500 }
    );
  }
}

// Create a new quiz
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
        { message: 'Unauthorized. Please sign in to create quizzes' },
        { status: 401 }
      );
    }

    // Get quiz data from request
    const { title, description, subject, difficulty, questions, isPublic } = await request.json();

    // Validate required fields
    if (!title || !subject || !questions || questions.length === 0) {
      return NextResponse.json(
        { message: 'Title, subject, and at least one question are required' },
        { status: 400 }
      );
    }

    // Validate each question
    for (const question of questions) {
      if (!question.question || !question.options || question.options.length < 2 || 
          question.correctAnswer === undefined || question.correctAnswer < 0 || 
          question.correctAnswer >= question.options.length) {
        return NextResponse.json(
          { message: 'Each question must have question text, at least 2 options, and a valid correct answer' },
          { status: 400 }
        );
      }
    }

    // Connect to database
    await connectToDatabase();

    // Create new quiz
    const newQuiz = new Quiz({
      title,
      description,
      subject,
      difficulty: difficulty || 'Medium',
      questions,
      isPublic: isPublic || false,
      userId,
      userName,
    });

    // Save to database
    await newQuiz.save();

    return NextResponse.json(
      {
        message: 'Quiz created successfully',
        quiz: newQuiz,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating quiz:', error);
    return NextResponse.json(
      { message: 'Error creating quiz' },
      { status: 500 }
    );
  }
} 