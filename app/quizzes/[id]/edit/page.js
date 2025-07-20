"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/app/contexts/AuthContext';
import QuizForm from '@/app/components/QuizForm';
import Link from 'next/link';

export default function EditQuizPage() {
  const params = useParams();
  const router = useRouter();
  const { isSignedIn, userId, isLoading: authLoading } = useAuth();
  
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Redirect to login if not signed in
    if (!authLoading && !isSignedIn) {
      router.push('/auth/sign-in');
      return;
    }

    const fetchQuiz = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/quizzes/${params.id}`);
        
        if (response.status === 404) {
          setError('Quiz not found');
          return;
        }
        
        if (!response.ok) {
          throw new Error('Failed to fetch quiz');
        }
        
        const data = await response.json();
        setQuiz(data.quiz);
        
        // Check if user is the owner of the quiz
        if (data.quiz.userId !== userId) {
          setError('You do not have permission to edit this quiz');
        }
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (params.id && isSignedIn) {
      fetchQuiz();
    }
  }, [params.id, isSignedIn, userId, authLoading, router]);

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-16 px-4 text-center">
        <div className="bg-red-50 text-red-800 p-6 rounded-lg inline-block">
          <h2 className="text-2xl font-bold mb-4">Error</h2>
          <p className="mb-6">{error}</p>
          <Link 
            href="/quizzes"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Back to Quizzes
          </Link>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return null; // Will redirect in useEffect
  }

  if (!quiz) {
    return null;
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Link 
        href={`/quizzes/${params.id}`}
        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Back to Quiz
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Quiz</h1>
        <p className="text-gray-600">Update your quiz details and questions</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <QuizForm initialQuiz={quiz} />
      </div>
    </div>
  );
} 