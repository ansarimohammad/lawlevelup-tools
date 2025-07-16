import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

// Verify a JWT token
export function verifyJWT(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// Get JWT token from cookies
export function getTokenFromCookies() {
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

// Get authenticated user info from either Clerk or JWT
export function getAuthUser(auth, jwtPayload) {
  // If using Clerk
  if (auth?.userId) {
    return {
      userId: auth.userId,
      isAuthenticated: true,
      authType: 'clerk',
    };
  }
  
  // If using JWT
  if (jwtPayload) {
    return {
      userId: jwtPayload.userId,
      email: jwtPayload.email,
      role: jwtPayload.role,
      name: jwtPayload.name,
      isAuthenticated: true,
      authType: 'jwt',
    };
  }
  
  // Not authenticated
  return {
    isAuthenticated: false,
    authType: 'none',
  };
} 