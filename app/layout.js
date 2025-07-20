import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ClerkProvider, SignIn, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { AuthProvider } from "./contexts/AuthContext";
import { ClerkAuthSync } from "@/lib/auth/syncClerkSignIn";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Law Level Up Tools",
  description: "Legal tools to help you level up your legal knowledge",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <AuthProvider>
        <ClerkAuthSync />
        <html lang="en">
          <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased flex h-screen`}
          >
            {/* Sidebar */}
            <div className="w-64 bg-blue-600 text-white h-screen fixed left-0 top-0 shadow-xl z-10">
              <div className="p-6">
                <Link href="/" className="flex items-center space-x-3 mb-8">
            
                  <img src="/assets/logos/lawlevelup_logo_dark.png" />
                </Link>
                
                {/* Navigation */}
                <nav className="space-y-1 mt-8">
                  <Link href="/" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Home</span>
                  </Link>
                  <Link href="/flashcards" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span>Flashcards</span>
                  </Link>
                  <Link href="/quizzes" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span>Practice Quizzes</span>
                  </Link>
                  <SignedIn>
                    <Link href="/my-flashcards" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                      </svg>
                      <span>My Flashcards</span>
                    </Link>
                  </SignedIn>
                </nav>
              </div>
              
              {/* Auth section at bottom of sidebar */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-blue-500">
                <SignedIn>
                  <div className="flex items-center space-x-3">
                    <UserButton afterSignOutUrl="/" />
                    <span className="text-sm opacity-80">Your Account</span>
                  </div>
                </SignedIn>
                <SignedOut>
                  <Link href="/auth/sign-in" className="flex items-center justify-center space-x-2 bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    <span className="font-medium">Sign In</span>
                  </Link>
                </SignedOut>
              </div>
            </div>
            
            {/* Main content */}
            <div className="ml-64 flex-1 flex flex-col">
              <main className="flex-1 p-6">{children}</main>
              
              <footer className="bg-blue-600 text-white py-6 px-6">
                <div className="max-w-7xl mx-auto">
                  <p className="text-center text-blue-100">© {new Date().getFullYear()} LawLevelUp. All rights reserved.</p>
                </div>
              </footer>
            </div>
          </body>
        </html>
      </AuthProvider>
    </ClerkProvider>
  );
}
