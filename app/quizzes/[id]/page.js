"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/app/contexts/AuthContext';
import QuizRunner from '@/app/components/QuizRunner';
import Link from 'next/link';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const { isSignedIn, userId } = useAuth();
  
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [startQuiz, setStartQuiz] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/quizzes/${params.id}`);
        
        if (response.status === 404) {
          setError('Quiz not found');
          return;
        }
        
        if (response.status === 403) {
          setError('You do not have permission to view this quiz');
          return;
        }
        
        if (!response.ok) {
          throw new Error('Failed to fetch quiz');
        }
        
        const data = await response.json();
        setQuiz(data.quiz);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchQuiz();
    }
  }, [params.id]);

  const handleStartQuiz = () => {
    setStartQuiz(true);
  };

  const handleEditQuiz = () => {
    router.push(`/quizzes/${params.id}/edit`);
  };

  const handleDeleteQuiz = async () => {
    if (window.confirm('Are you sure you want to delete this quiz? This action cannot be undone.')) {
      try {
        const response = await fetch(`/api/quizzes/${params.id}`, {
          method: 'DELETE',
        });
        
        if (!response.ok) {
          throw new Error('Failed to delete quiz');
        }
        
        router.push('/quizzes');
        router.refresh();
      } catch (err) {
        console.error('Error deleting quiz:', err);
        alert('An error occurred while trying to delete the quiz');
      }
    }
  };

  if (loading) {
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

  if (!quiz) {
    return null;
  }

  // If quiz has started, show the quiz runner
  if (startQuiz) {
    return (
      <div className="container mx-auto py-8 px-4">
        <QuizRunner quiz={quiz} />
      </div>
    );
  }

  // Otherwise, show the quiz details and start button
  return (
    <div className="container mx-auto py-8 px-4">
      <Link 
        href="/quizzes"
        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Back to Quizzes
      </Link>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 py-6 px-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">{quiz.title}</h1>
              <div className="flex items-center flex-wrap gap-2">
                <span className={`text-xs font-medium py-1 px-3 rounded-full ${
                  quiz.difficulty === 'Easy' ? 'bg-green-500 text-white' : 
                  quiz.difficulty === 'Medium' ? 'bg-yellow-500 text-white' : 
                  'bg-red-500 text-white'
                }`}>
                  {quiz.difficulty}
                </span>
                <span className="text-sm text-white">{quiz.questions.length} questions</span>
                <span className="text-sm text-white">Subject: {quiz.subject}</span>
              </div>
            </div>

            {isSignedIn && userId === quiz.userId && (
              <div className="mt-4 md:mt-0 flex space-x-2">
                <button
                  onClick={handleEditQuiz}
                  className="px-3 py-1 bg-white text-indigo-600 hover:bg-opacity-90 rounded-md text-sm font-medium focus:outline-none"
                >
                  Edit
                </button>
                <button
                  onClick={handleDeleteQuiz}
                  className="px-3 py-1 bg-red-500 text-white hover:bg-red-600 rounded-md text-sm font-medium focus:outline-none"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-lg font-medium mb-2">Description</h2>
            <p className="text-gray-700">
              {quiz.description || 'No description provided for this quiz.'}
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-lg font-medium mb-2">Quiz Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-gray-500 text-sm">Questions</div>
                <div className="text-2xl font-bold text-gray-800">{quiz.questions.length}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-gray-500 text-sm">Created By</div>
                <div className="text-lg font-medium text-gray-800">{quiz.userName}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-gray-500 text-sm">Created On</div>
                <div className="text-lg font-medium text-gray-800">
                  {new Date(quiz.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button
              onClick={handleStartQuiz}
              className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white text-lg font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 