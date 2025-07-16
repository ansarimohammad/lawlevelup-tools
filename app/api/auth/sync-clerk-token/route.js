import { NextResponse } from 'next/server';
import { getAuth } from '@clerk/nextjs/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';
import { setAuthToken } from '@/lib/auth/tokenUtils';

// This endpoint syncs Clerk authentication with our JWT token system
export async function POST(request) {
  try {
    // Verify the user is authenticated with Clerk
    const auth = getAuth(request);
    if (!auth.userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    
    // Get data from the request
    const { userId, email, name, role } = await request.json();
    
    // Verify that the user ID matches the authenticated user
    if (auth.userId !== userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    
    // Connect to the database
    await connectToDatabase();
    
    // Find or create the user in our database
    let user = await User.findOne({ clerkId: userId });
    
    // If user doesn't exist by clerkId, try finding by email
    if (!user && email) {
      user = await User.findOne({ email });
    }
    
    // Create new user if not found
    if (!user) {
      user = new User({
        name,
        email,
        clerkId: userId,
        role: role || 'student'
      });
      await user.save();
    } else {
      // Update existing user info
      user.clerkId = userId;
      if (name) user.name = name;
      if (email && !user.email) user.email = email;
      await user.save();
    }
    
    // Create a JWT token for the user
    const token = setAuthToken(userId, email, user.role, name);
    
    return NextResponse.json({
      message: 'Authentication synced successfully',
      userId,
      role: user.role
    });
  } catch (error) {
    console.error('Error syncing clerk token:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
} 