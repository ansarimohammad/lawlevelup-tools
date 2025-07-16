import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

// Set a JWT token as a cookie
export function setAuthToken(userId, email, role, name) {
  const token = jwt.sign(
    { userId, email, role, name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  cookies().set({
    name: 'auth-token',
    value: token,
    httpOnly: true,
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  });
  
  return token;
}

// Get and verify the JWT token from cookies
export function getAuthToken() {
  const authToken = cookies().get('auth-token')?.value;
  
  if (!authToken) {
    return null;
  }
  
  try {
    return jwt.verify(authToken, process.env.JWT_SECRET);
  } catch (error) {
    // Token is invalid or expired
    return null;
  }
}

// Clear the auth token cookie
export function clearAuthToken() {
  cookies().delete('auth-token');
}

// Create a bridging function to set a JWT token for a Clerk user
// This is useful for API routes that expect JWT auth
export function createJwtForClerkUser(clerkUserId, email, role, name) {
  return setAuthToken(clerkUserId, email, role, name);
} 