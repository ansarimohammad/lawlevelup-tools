import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Quiz from '@/models/Quiz';
import User from '@/models/User';
import { getAuth } from '@clerk/nextjs/server';
import { verifyJWT } from '@/lib/auth/utils';

// Get quiz by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;
    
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

    // Get quiz from database
    const quiz = await Quiz.findById(id);

    // Check if quiz exists
    if (!quiz) {
      return NextResponse.json(
        { message: 'Quiz not found' },
        { status: 404 }
      );
    }

    // Check if user is authorized to view this quiz
    if (!quiz.isPublic && quiz.userId !== userId && quiz.userId !== customUserId) {
      return NextResponse.json(
        { message: 'Unauthorized to access this quiz' },
        { status: 403 }
      );
    }

    return NextResponse.json({ quiz });
  } catch (error) {
    console.error('Error fetching quiz:', error);
    return NextResponse.json(
      { message: 'Error fetching quiz' },
      { status: 500 }
    );
  }
}

// Update quiz by ID
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    
    // Get authentication information
    const auth = getAuth(request);
    let userId = auth.userId;

    // Check for JWT token in cookies for custom authentication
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
        { message: 'Unauthorized. Please sign in to update quizzes' },
        { status: 401 }
      );
    }

    // Connect to database
    await connectToDatabase();

    // Get quiz from database
    const quiz = await Quiz.findById(id);

    // Check if quiz exists
    if (!quiz) {
      return NextResponse.json(
        { message: 'Quiz not found' },
        { status: 404 }
      );
    }

    // Check if user is authorized to update this quiz
    if (quiz.userId !== userId) {
      return NextResponse.json(
        { message: 'Unauthorized to update this quiz' },
        { status: 403 }
      );
    }

    // Get quiz data from request
    const { title, description, subject, difficulty, questions, isPublic } = await request.json();

    // Validate required fields
    if (title) quiz.title = title;
    if (description !== undefined) quiz.description = description;
    if (subject) quiz.subject = subject;
    if (difficulty) quiz.difficulty = difficulty;
    
    if (questions && questions.length > 0) {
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
      quiz.questions = questions;
    }

    if (isPublic !== undefined) quiz.isPublic = isPublic;

    // Save updated quiz
    await quiz.save();

    return NextResponse.json({
      message: 'Quiz updated successfully',
      quiz,
    });
  } catch (error) {
    console.error('Error updating quiz:', error);
    return NextResponse.json(
      { message: 'Error updating quiz' },
      { status: 500 }
    );
  }
}

// Delete quiz by ID
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    // Get authentication information
    const auth = getAuth(request);
    let userId = auth.userId;

    // Check for JWT token in cookies for custom authentication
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
        { message: 'Unauthorized. Please sign in to delete quizzes' },
        { status: 401 }
      );
    }

    // Connect to database
    await connectToDatabase();

    // Get quiz from database
    const quiz = await Quiz.findById(id);

    // Check if quiz exists
    if (!quiz) {
      return NextResponse.json(
        { message: 'Quiz not found' },
        { status: 404 }
      );
    }

    // Check if user is authorized to delete this quiz
    if (quiz.userId !== userId) {
      return NextResponse.json(
        { message: 'Unauthorized to delete this quiz' },
        { status: 403 }
      );
    }

    // Delete quiz
    await Quiz.findByIdAndDelete(id);

    return NextResponse.json({
      message: 'Quiz deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting quiz:', error);
    return NextResponse.json(
      { message: 'Error deleting quiz' },
      { status: 500 }
    );
  }
} 