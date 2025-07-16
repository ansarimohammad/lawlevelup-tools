"use client";

import { useState } from 'react';

export default function Flashcard({ term, definition }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div 
      className="cursor-pointer relative bg-white shadow-lg rounded-xl overflow-hidden h-[200px] transform transition-transform duration-500 hover:-translate-y-1"
      onClick={toggleFlip}
    >
      <div className={`absolute inset-0 bg-gradient-to-br from-white to-blue-50 flex flex-col items-center justify-center p-6 transition-all duration-500 ${isFlipped ? 'opacity-0' : 'opacity-100'}`}>
        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{term}</h3>
        <p className="text-blue-600 text-sm font-medium">Click to reveal</p>
      </div>
      
      <div 
        className={`absolute inset-0 bg-blue-600 text-white flex flex-col items-center justify-center p-6 transition-all duration-500 ${isFlipped ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="text-white mb-3">{definition}</p>
        <p className="text-blue-200 text-sm font-medium">Click to flip back</p>
      </div>
    </div>
  );
} 