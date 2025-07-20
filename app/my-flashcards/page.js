'use client';

import { useAuth } from '../contexts/AuthContext';
import MyFlashcards from '../components/MyFlashcards';

export default function MyFlashcardsPage() {
  const { isSignedIn, isAuthenticated, isLoaded } = useAuth();
  
  // Use either isSignedIn or isAuthenticated, whichever is true
  const userIsAuthenticated = isSignedIn || isAuthenticated;
  
  if (!isLoaded) {
    return (
      <div className="w-full">
        <div className="bg-white rounded-xl p-6 shadow-md text-center">
          <p className="text-blue-600">Loading...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="flex items-center mb-6">
          <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="white" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 sm:text-3xl">
              My Flashcards
            </h1>
            <p className="text-gray-600">
              Create and manage your personal flashcards
            </p>
          </div>
        </div>
      </div>
      
      {!userIsAuthenticated ? (
        <div className="bg-white rounded-xl p-8 shadow-md text-center">
          <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-6">
            Please sign in to create and manage your flashcards.
          </p>
          <a
            href="/auth/sign-in"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Sign In
          </a>
        </div>
      ) : (
        <MyFlashcards />
      )}
    </div>
  );
} 