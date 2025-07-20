"use client";

import { useRouter } from 'next/navigation';

export default function QuizCard({ quiz }) {
  const router = useRouter();
  
  // Navigate to the quiz page when clicked
  const handleClick = () => {
    router.push(`/quizzes/${quiz._id}`);
  };

  return (
    <div 
      className="bg-white shadow-lg rounded-xl overflow-hidden cursor-pointer transform transition-transform duration-300 hover:-translate-y-1"
      onClick={handleClick}
    >
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2"></div>
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <span className={`text-xs font-medium py-1 px-2 rounded-full ${
            quiz.difficulty === 'Easy' ? 'bg-green-100 text-green-800' : 
            quiz.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
            'bg-red-100 text-red-800'
          }`}>
            {quiz.difficulty}
          </span>
          <span className="text-xs text-gray-500">{quiz.questions.length} questions</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2">{quiz.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{quiz.description || 'No description provided'}</p>
        
        <div className="flex justify-between items-center">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-medium py-1 px-2 rounded">
            {quiz.subject}
          </span>
          <div className="flex items-center text-sm text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {new Date(quiz.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
} 