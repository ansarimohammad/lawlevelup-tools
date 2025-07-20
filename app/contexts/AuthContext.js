'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth as useClerkAuth } from '@clerk/nextjs';

// Create the auth context
const AuthContext = createContext();

// Provider component that wraps the app and provides auth context
export function AuthProvider({ children }) {
  // Clerk authentication state
  const { isLoaded, isSignedIn, userId } = useClerkAuth();
  
  // Our combined auth state
  const [authState, setAuthState] = useState({
    isLoaded: false,
    isAuthenticated: false,
    isSignedIn: false, // Add isSignedIn property
    userId: null,
    role: null,
    email: null,
    name: null,
    authType: null, // 'clerk' or 'jwt'
  });

  // Fetch user role and auth info when auth state changes
  useEffect(() => {
    // Skip if Clerk auth is not loaded yet
    if (!isLoaded) return;
    
    // Check authentication status
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/check-role');
        const data = await res.json();
        
        setAuthState({
          isLoaded: true,
          isAuthenticated: data.authenticated,
          isSignedIn: isSignedIn || data.authenticated, // Set isSignedIn based on Clerk or our auth
          userId: data.userId,
          role: data.role || 'student',
          email: data.email,
          name: data.name,
          authType: data.authType,
        });
      } catch (error) {
        console.error('Error checking authentication:', error);
        setAuthState({
          isLoaded: true,
          isAuthenticated: false,
          isSignedIn: isSignedIn, // Still use Clerk's isSignedIn if our API fails
          userId: null,
          role: null,
          email: null,
          name: null,
          authType: null,
        });
      }
    };

    checkAuth();
  }, [isLoaded, isSignedIn, userId]);

  // Check if the user has a specific role
  const hasRole = (role) => {
    return authState.role === role;
  };

  // Check if the user has admin privileges
  const isAdmin = () => {
    return hasRole('admin');
  };

  // Check if the user has teacher privileges
  const isTeacher = () => {
    return hasRole('teacher') || hasRole('admin');
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        hasRole,
        isAdmin,
        isTeacher,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use the auth context
export const useAuth = () => useContext(AuthContext); 