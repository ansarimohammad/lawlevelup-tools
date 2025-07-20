"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/contexts/AuthContext';
import QuizForm from '@/app/components/QuizForm';

export default function CreateQuizPage() {
  const { isSignedIn, isLoading } = useAuth();
  const router = useRouter();

  // Redirect to login if not signed in
  useEffect(() => {
    if (!isLoading && !isSignedIn) {
      router.push('/auth/sign-in');
    }
  }, [isSignedIn, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!isSignedIn) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create a New Quiz</h1>
        <p className="text-gray-600">Design your own legal practice quiz to test knowledge and skills</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <QuizForm />
      </div>
    </div>
  );
} 