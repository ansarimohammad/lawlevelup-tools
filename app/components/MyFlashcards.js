'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import FlashcardForm from './FlashcardForm';
import Flashcard from './Flashcard';

export default function MyFlashcards() {
  const { isAuthenticated, isSignedIn, userId } = useAuth();
  const userIsAuthenticated = isSignedIn || isAuthenticated;
  
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingFlashcard, setEditingFlashcard] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [categories, setCategories] = useState(['all']);
  
  // Fetch user's flashcards
  useEffect(() => {
    if (!userIsAuthenticated) return;
    
    const fetchFlashcards = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/user');
        
        if (!response.ok) {
          throw new Error('Failed to fetch flashcards');
        }
        
        const data = await response.json();
        setFlashcards(data.flashcards || []);
        
        // Extract unique categories
        const uniqueCategories = ['all', ...new Set(data.flashcards.map(card => card.category))];
        setCategories(uniqueCategories);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchFlashcards();
  }, [userIsAuthenticated]);
  
  // Handle successful flashcard creation/update
  const handleFlashcardSuccess = (flashcard) => {
    if (editingFlashcard) {
      // Update existing flashcard
      setFlashcards(cards => 
        cards.map(card => 
          card._id === flashcard._id ? flashcard : card
        )
      );
      setEditingFlashcard(null);
    } else {
      // Add new flashcard
      setFlashcards(cards => [flashcard, ...cards]);
      setShowForm(false);
    }
  };
  
  // Handle flashcard deletion
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this flashcard?')) return;
    
    try {
      const response = await fetch(`/api/flashcards/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete flashcard');
      }
      
      setFlashcards(cards => cards.filter(card => card._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };
  
  // Filter flashcards by category
  const filteredFlashcards = filterCategory === 'all' 
    ? flashcards 
    : flashcards.filter(card => card.category === filterCategory);
  
  if (!userIsAuthenticated) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-md text-center">
        <p className="text-gray-600">Please sign in to create and manage flashcards.</p>
      </div>
    );
  }
  
  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-md text-center">
        <p className="text-blue-600">Loading your flashcards...</p>
      </div>
    );
  }
  
  return (
    <div>
      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}
      
      {editingFlashcard ? (
        <FlashcardForm 
          flashcard={editingFlashcard} 
          onSuccess={handleFlashcardSuccess} 
          onCancel={() => setEditingFlashcard(null)} 
        />
      ) : showForm ? (
        <FlashcardForm 
          onSuccess={handleFlashcardSuccess} 
          onCancel={() => setShowForm(false)} 
        />
      ) : (
        <div className="bg-white rounded-xl p-6 shadow-md mb-8 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">My Flashcards</h2>
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Create Flashcard
          </button>
        </div>
      )}
      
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
              <div className="absolute top-2 right-2 flex space-x-1">
                <button
                  onClick={() => setEditingFlashcard(card)}
                  className="p-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                  aria-label="Edit"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
                <button
                  onClick={() => handleDelete(card._id)}
                  className="p-1 bg-red-600 text-white rounded hover:bg-red-700"
                  aria-label="Delete"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`p-1 ${card.isPublic ? 'bg-green-600' : 'bg-gray-500'} text-white rounded`} title={card.isPublic ? 'Public' : 'Private'}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    {card.isPublic ? (
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                    ) : (
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    )}
                  </svg>
                </div>
              </div>
              <div className="absolute top-2 left-2">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {card.category}
                </span>
              </div>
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
              ? "You haven't created any flashcards yet." 
              : `No flashcards found in the "${filterCategory}" category.`}
          </p>
          {flashcards.length === 0 && (
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Create Your First Flashcard
            </button>
          )}
        </div>
      )}
    </div>
  );
} 