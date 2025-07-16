import { clerkClient } from "@clerk/clerk-sdk-node";
import { connectToDatabase } from "../mongodb";
import User from "@/models/User";

/**
 * Sync a Clerk user with our MongoDB database
 * @param {string} clerkUserId - The Clerk user ID
 * @param {Object} userData - Optional user data to update
 * @returns {Promise<Object>} - Returns the synchronized user object
 */
export async function syncUserWithClerk(clerkUserId, userData = {}) {
  try {
    // Connect to the database
    await connectToDatabase();
    
    // Get the user from Clerk
    const clerkUser = await clerkClient.users.getUser(clerkUserId);
    if (!clerkUser) {
      throw new Error("Clerk user not found");
    }
    
    // Get the user's email and name from Clerk
    const email = clerkUser.emailAddresses[0]?.emailAddress;
    const firstName = clerkUser.firstName || "";
    const lastName = clerkUser.lastName || "";
    const name = userData.name || `${firstName} ${lastName}`.trim();
    
    // Check if user already exists in our database by clerkId
    let user = await User.findOne({ clerkId: clerkUserId });
    
    // If user doesn't exist by clerkId, try finding by email
    if (!user && email) {
      user = await User.findOne({ email });
      
      // If found by email, update the clerkId
      if (user) {
        user.clerkId = clerkUserId;
      }
    }
    
    // If user still doesn't exist, create a new one
    if (!user) {
      user = new User({
        name,
        email,
        clerkId: clerkUserId,
        role: userData.role || clerkUser.publicMetadata?.role || "student"
      });
    } else {
      // Update existing user with new data
      if (userData.name) user.name = userData.name;
      if (userData.role) user.role = userData.role;
      if (!user.email && email) user.email = email;
    }
    
    // Save the user
    await user.save();
    
    // Make sure the role in Clerk matches the one in our database
    if (user.role !== clerkUser.publicMetadata?.role) {
      await clerkClient.users.updateUser(clerkUserId, {
        publicMetadata: { role: user.role }
      });
    }
    
    return user;
  } catch (error) {
    console.error("Error syncing user:", error);
    throw error;
  }
}

/**
 * Handle Clerk webhook events to keep users in sync
 * @param {Object} event - The Clerk webhook event
 */
export async function handleClerkWebhook(event) {
  try {
    const { type, data } = event;
    
    // Handle user creation
    if (type === "user.created") {
      await syncUserWithClerk(data.id);
    }
    
    // Handle user update
    if (type === "user.updated") {
      await syncUserWithClerk(data.id);
    }
    
    // Handle user deletion
    if (type === "user.deleted") {
      await connectToDatabase();
      await User.findOneAndUpdate(
        { clerkId: data.id },
        { clerkId: null } // Don't delete the user, just unlink from Clerk
      );
    }
  } catch (error) {
    console.error("Error handling webhook:", error);
    throw error;
  }
} 