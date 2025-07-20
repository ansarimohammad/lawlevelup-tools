'use client';

import { useState, useEffect } from 'react';
import Flashcard from '../components/Flashcard';
import { useAuth } from '../contexts/AuthContext';
import Link from 'next/link';

export default function FlashcardsPage() {
  const { isAuthenticated, isSignedIn, userId } = useAuth();
  const userIsAuthenticated = isSignedIn || isAuthenticated;
  
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [categories, setCategories] = useState(['all']);

  useEffect(() => {
    const fetchFlashcards = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/flashcards');
        
        if (!response.ok) {
          throw new Error('Failed to fetch flashcards');
        }
        
        const data = await response.json();
        setFlashcards(data.flashcards || []);
        
        // Extract unique categories
        const uniqueCategories = ['all', ...new Set(data.flashcards.map(card => card.category))];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error('Error fetching flashcards:', err);
        setError('Failed to load flashcards. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchFlashcards();
  }, []);

  // Filter flashcards by category
  const filteredFlashcards = filterCategory === 'all' 
    ? flashcards 
    : flashcards.filter(card => card.category === filterCategory);

  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="flex items-center mb-6">
          <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="white" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 sm:text-3xl">
              Legal Terminology Flashcards
            </h1>
            <p className="text-gray-600">
              Click on a card to reveal its definition
            </p>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
            </div>
            <span className="font-semibold text-gray-700">Total cards: {loading ? '...' : flashcards.length}</span>
          </div>
          {userIsAuthenticated && (
            <Link href="/my-flashcards" className="text-blue-600 hover:text-blue-800 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
              Manage Your Flashcards
            </Link>
          )}
        </div>
      </div>
      
      {error ? (
        <div className="bg-red-50 p-4 rounded-lg mb-6 text-red-700">
          {error}
        </div>
      ) : loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          {flashcards.length > 0 && (
            <div className="mb-6 bg-white rounded-lg p-4 shadow-sm flex flex-wrap items-center">
              <span className="text-gray-600 mr-2">Filter by category:</span>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setFilterCategory(category)}
                    className={`px-3 py-1 text-sm rounded-full ${
                      filterCategory === category
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    }`}
                  >
                    {category === 'all' ? 'All Categories' : category}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {filteredFlashcards.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredFlashcards.map((card) => (
                <div key={card._id} className="relative">
                  <Flashcard 
                    term={card.term} 
                    definition={card.definition} 
                  />
                  <div className="absolute top-2 left-2">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {card.category}
                    </span>
                  </div>
                  {card.userId === userId && (
                    <div className="absolute top-2 right-2">
                      <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded">
                        Your Card
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-blue-50 p-8 rounded-xl text-center">
              <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900">No flashcards found</h3>
              <p className="mt-2 text-gray-600">
                {flashcards.length === 0 
                  ? "There are no flashcards available yet." 
                  : `No flashcards found in the "${filterCategory}" category.`}
              </p>
              <Link href="/my-flashcards" className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-block">
                Create Your Own Flashcards
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
} 