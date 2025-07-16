'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FlashcardForm({ flashcard, onSuccess, onCancel }) {
  const router = useRouter();
  const isEditing = !!flashcard;
  
  const [formData, setFormData] = useState({
    term: flashcard?.term || '',
    definition: flashcard?.definition || '',
    category: flashcard?.category || 'General',
    isPublic: flashcard?.isPublic || false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    try {
      const url = isEditing 
        ? `/api/flashcards/${flashcard._id}`
        : '/api/flashcards';
      
      const method = isEditing ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }
      
      // Clear the form or close the edit form
      if (!isEditing) {
        setFormData({
          term: '',
          definition: '',
          category: 'General',
          isPublic: false,
        });
      }
      
      // Refresh the page data
      router.refresh();
      
      // Call onSuccess callback
      if (onSuccess) {
        onSuccess(data.flashcard);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg mb-8 border-2 border-blue-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-blue-100 pb-3">
        {isEditing ? 'Edit Flashcard' : 'Create a New Flashcard'}
      </h2>
      
      {error && (
        <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg border border-red-200 font-medium">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="block text-gray-800 text-base font-medium mb-2" htmlFor="term">
            Term <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="term"
            name="term"
            value={formData.term}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white shadow-sm"
            placeholder="Enter the term"
            required
          />
        </div>
        
        <div className="mb-5">
          <label className="block text-gray-800 text-base font-medium mb-2" htmlFor="definition">
            Definition <span className="text-red-500">*</span>
          </label>
          <textarea
            id="definition"
            name="definition"
            value={formData.definition}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white shadow-sm"
            rows="4"
            placeholder="Enter the definition"
            required
          />
        </div>
        
        <div className="mb-5">
          <label className="block text-gray-800 text-base font-medium mb-2" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white shadow-sm"
          >
            <option value="General">General</option>
            <option value="Contracts">Contracts</option>
            <option value="Criminal Law">Criminal Law</option>
            <option value="Constitutional Law">Constitutional Law</option>
            <option value="Torts">Torts</option>
            <option value="Property Law">Property Law</option>
            <option value="Legal Principles">Legal Principles</option>
            <option value="Civil Procedure">Civil Procedure</option>
          </select>
        </div>
        
        <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <label className="flex items-center cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                name="isPublic"
                checked={formData.isPublic}
                onChange={handleChange}
                className="sr-only"
              />
              <div className={`block w-14 h-8 rounded-full ${formData.isPublic ? 'bg-blue-600' : 'bg-gray-300'} transition-colors`}></div>
              <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform transform ${formData.isPublic ? 'translate-x-6' : ''}`}></div>
            </div>
            <span className="ml-3 text-gray-800 font-medium">Make this flashcard public</span>
          </label>
          <p className="text-sm text-gray-600 mt-2 ml-14">
            {formData.isPublic 
              ? "Public flashcards can be viewed by all users" 
              : "Private flashcards are visible only to you"}
          </p>
        </div>
        
        <div className="flex justify-end space-x-4">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-md"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </span>
              )
              : isEditing
                ? 'Update Flashcard'
                : 'Create Flashcard'}
          </button>
        </div>
      </form>
    </div>
  );
} 