'use client';

import { useAuth as useClerkAuth } from '@clerk/nextjs';
import { useEffect } from 'react';

/**
 * Custom hook to sync Clerk sign-in with JWT tokens
 * This keeps both authentication systems in sync
 */
export function useSyncClerkAuth() {
  const { isSignedIn, userId, user } = useClerkAuth();

  useEffect(() => {
    // Skip if not signed in or user data isn't loaded
    if (!isSignedIn || !userId || !user) return;
    
    const syncAuth = async () => {
      try {
        // Get user's primary email
        const primaryEmail = user.primaryEmailAddress?.emailAddress;
        if (!primaryEmail) return;
        
        // Get user's name
        const firstName = user.firstName || '';
        const lastName = user.lastName || '';
        const name = `${firstName} ${lastName}`.trim();
        
        // Get user's role from metadata
        const role = user.publicMetadata?.role || 'student';
        
        // Sync the user's session with our JWT system
        await fetch('/api/auth/sync-clerk-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId,
            email: primaryEmail,
            name,
            role,
          }),
        });
      } catch (error) {
        console.error('Failed to sync auth status:', error);
      }
    };

    syncAuth();
  }, [isSignedIn, userId, user]);
}

/**
 * Component that syncs Clerk auth with our JWT system
 */
export function ClerkAuthSync() {
  useSyncClerkAuth();
  return null;
} 