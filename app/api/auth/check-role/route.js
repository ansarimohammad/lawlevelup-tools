import { NextResponse } from 'next/server';
import { clerkClient } from '@clerk/clerk-sdk-node';
import { getAuth } from '@clerk/nextjs/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

// Helper function to verify JWT tokens
const verifyJwtToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};

export async function GET(request) {
  try {
    // Check for JWT auth first (legacy auth system)
    const authToken = cookies().get('auth-token')?.value;
    let userId, role, email, name;
    let authType = 'none';
    
    if (authToken) {
      // Verify the JWT token
      const decoded = verifyJwtToken(authToken);
      
      if (decoded) {
        // User authenticated via JWT
        userId = decoded.userId;
        role = decoded.role;
        email = decoded.email;
        authType = 'jwt';
        
        // Get additional user info from database
        await connectToDatabase();
        const user = await User.findById(userId);
        if (user) {
          name = user.name;
        }
      }
    }
    
    // If JWT auth failed, try Clerk auth
    if (!userId) {
      // Get the current user from Clerk
      const auth = getAuth(request);
      const clerkUserId = auth.userId;
      
      // Check if user is authenticated with Clerk
      if (clerkUserId) {
        // Get the user from Clerk
        const clerkUser = await clerkClient.users.getUser(clerkUserId);
        
        if (clerkUser) {
          userId = clerkUserId;
          authType = 'clerk';
          email = clerkUser.emailAddresses[0]?.emailAddress;
          name = `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim();
          
          // Get role from metadata or check in our database
          role = clerkUser?.publicMetadata?.role;
          
          // If role is not in Clerk metadata, check our database
          if (!role) {
            await connectToDatabase();
            const dbUser = await User.findOne({ clerkId: clerkUserId });
            
            // If user exists in our database, use that role
            if (dbUser) {
              role = dbUser.role || 'student';
              
              // Update Clerk metadata with the role from our database
              await clerkClient.users.updateUser(clerkUserId, {
                publicMetadata: { role: dbUser.role }
              });
            } 
            // If user doesn't exist in our database, create one
            else {
              const newUser = new User({
                name,
                email,
                clerkId: clerkUserId,
                role: 'student'
              });
              await newUser.save();
              role = 'student';
              
              // Update Clerk metadata
              await clerkClient.users.updateUser(clerkUserId, {
                publicMetadata: { role: 'student' }
              });
            }
          }
        }
      }
    }
    
    // No authentication found
    if (!userId) {
      return NextResponse.json(
        { authenticated: false }, 
        { status: 200 }
      );
    }
    
    return NextResponse.json({
      authenticated: true,
      authType,
      userId,
      role,
      email,
      name
    });
  } catch (error) {
    console.error('Error checking role:', error);
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
} 