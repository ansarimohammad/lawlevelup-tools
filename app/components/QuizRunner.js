"use client";

import { useState, useEffect } from 'react';

export default function QuizRunner({ quiz }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [timerActive, setTimerActive] = useState(true);

  // Current question
  const currentQuestion = quiz.questions[currentQuestionIndex];
  
  // Start timer when component mounts
  useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => {
        setTimeSpent((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Handle option selection
  const handleOptionSelect = (optionIndex) => {
    if (!isAnswerChecked) {
      setSelectedOption(optionIndex);
    }
  };

  // Check answer
  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    
    setIsAnswerChecked(true);
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    // Save answer data
    setAnswers([
      ...answers,
      {
        questionIndex: currentQuestionIndex,
        selectedOption,
        isCorrect,
      },
    ]);
  };

  // Move to next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsAnswerChecked(false);
    } else {
      // Quiz completed
      setQuizCompleted(true);
      setTimerActive(false);
    }
  };

  // Restart quiz
  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
    setTimeSpent(0);
    setTimerActive(true);
  };

  // Calculate percentage score
  const calculatePercentage = () => {
    return Math.round((score / quiz.questions.length) * 100);
  };

  // Get feedback based on score percentage
  const getFeedback = () => {
    const percentage = calculatePercentage();
    
    if (percentage >= 90) return "Excellent! You've mastered this topic!";
    if (percentage >= 80) return "Great job! You have a strong understanding.";
    if (percentage >= 70) return "Good work! You're on the right track.";
    if (percentage >= 60) return "Not bad, but there's room for improvement.";
    return "Keep studying. Review the material and try again.";
  };

  // Results view
  if (quizCompleted) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Quiz Results</h2>
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-indigo-100 text-indigo-800 mb-4">
            <span className="text-3xl font-bold">{calculatePercentage()}%</span>
          </div>
          <p className="text-xl">
            You scored {score} out of {quiz.questions.length}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Time spent: {formatTime(timeSpent)}
          </p>
        </div>
        
        <div className="mb-6 p-4 rounded-lg bg-indigo-50 border border-indigo-100">
          <p className="font-medium text-indigo-900">{getFeedback()}</p>
        </div>
        
        <div className="space-y-6 mb-8">
          <h3 className="text-lg font-medium">Question Review</h3>
          
          {quiz.questions.map((question, index) => {
            const answer = answers.find(a => a.questionIndex === index);
            const isCorrect = answer?.isCorrect;
            
            return (
              <div 
                key={index}
                className={`p-4 rounded-lg ${
                  isCorrect 
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium">Question {index + 1}</h4>
                  <span className={`text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                    {isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <p className="mb-3">{question.question}</p>
                
                <div className="space-y-2 mb-3">
                  {question.options.map((option, optIndex) => (
                    <div 
                      key={optIndex}
                      className={`p-2 rounded ${
                        question.correctAnswer === optIndex
                          ? 'bg-green-100 border border-green-200'
                          : answer?.selectedOption === optIndex && !isCorrect
                            ? 'bg-red-100 border border-red-200'
                            : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      {option}
                    </div>
                  ))}
                </div>
                
                {question.explanation && (
                  <div className="mt-3 text-sm bg-yellow-50 border border-yellow-200 p-2 rounded">
                    <span className="font-medium">Explanation:</span> {question.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="flex justify-center">
          <button
            onClick={handleRestartQuiz}
            className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz-taking view
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-medium">{quiz.title}</h2>
        <div className="text-sm text-gray-500">
          <span className="font-medium">{currentQuestionIndex + 1}</span>/{quiz.questions.length} • 
          Time: <span className="font-medium">{formatTime(timeSpent)}</span>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full" 
            style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-4">{currentQuestion.question}</h3>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, optionIndex) => (
            <div 
              key={optionIndex}
              onClick={() => handleOptionSelect(optionIndex)}
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedOption === optionIndex
                  ? isAnswerChecked
                    ? optionIndex === currentQuestion.correctAnswer
                      ? 'bg-green-100 border-green-300'
                      : 'bg-red-100 border-red-300'
                    : 'bg-indigo-50 border-indigo-300'
                  : isAnswerChecked && optionIndex === currentQuestion.correctAnswer
                    ? 'bg-green-100 border-green-300'
                    : 'hover:bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-6 h-6 flex items-center justify-center rounded-full mr-3 ${
                  selectedOption === optionIndex
                    ? isAnswerChecked
                      ? optionIndex === currentQuestion.correctAnswer
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                      : 'bg-indigo-500 text-white'
                    : isAnswerChecked && optionIndex === currentQuestion.correctAnswer
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200'
                }`}>
                  {String.fromCharCode(65 + optionIndex)}
                </div>
                <span>{option}</span>
              </div>
            </div>
          ))}
        </div>
        
        {isAnswerChecked && currentQuestion.explanation && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm">
              <span className="font-medium">Explanation:</span> {currentQuestion.explanation}
            </p>
          </div>
        )}
      </div>
      
      <div className="flex justify-between">
        {!isAnswerChecked ? (
          <button
            onClick={handleCheckAnswer}
            disabled={selectedOption === null}
            className={`px-4 py-2 rounded-md ${
              selectedOption === null
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNextQuestion}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'See Results'}
          </button>
        )}
        
        <div className="text-sm font-medium">
          Score: {score}/{currentQuestionIndex + (isAnswerChecked ? 1 : 0)}
        </div>
      </div>
    </div>
  );
} 