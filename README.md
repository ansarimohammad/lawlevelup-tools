# Law Level Up Tools

A Next.js application for legal terminology learning tools with dual authentication support.

## Features

- Legal terminology flashcards
- User authentication with Clerk and custom JWT
- Modern, responsive UI with blue theme

## Authentication Setup

This project uses a dual authentication system that integrates [Clerk](https://clerk.dev) with a custom JWT-based authentication system. This allows for both modern OAuth authentication via Clerk and traditional email/password authentication.

### Environment Variables

Create a `.env.local` file in the project root with the following variables:

```bash
# MongoDB Connection
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/your_database?retryWrites=true&w=majority

# JWT Secret for custom auth
JWT_SECRET=your_jwt_secret_key_at_least_32_chars_long

# Clerk API Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
CLERK_SECRET_KEY=your_secret_key_here

# Clerk URL Configuration
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/flashcards
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/flashcards

# Clerk Webhook Secret
CLERK_WEBHOOK_SECRET=your_webhook_secret_from_clerk_dashboard

# Next.js
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Setting up Clerk Webhooks

To keep user data synchronized between Clerk and your MongoDB database:

1. Go to your Clerk Dashboard
2. Navigate to Webhooks
3. Create a new webhook with the endpoint URL: `https://your-domain.com/api/webhooks/clerk`
4. Enable the following events:
   - `user.created`
   - `user.updated`
   - `user.deleted`
5. Copy the signing secret and add it to your `.env.local` as `CLERK_WEBHOOK_SECRET`

## Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Authentication Flow

This application supports two authentication flows:

1. **Clerk Authentication**: Modern OAuth and social login
   - Uses `/auth/sign-in` and `/auth/sign-up` routes
   - Stores user data in Clerk and syncs with MongoDB

2. **Custom JWT Authentication**: Traditional email/password login
   - Uses `/api/auth/signin` and `/api/auth/signup` API routes
   - Stores user data in MongoDB with password hashing

Both systems are kept in sync automatically using webhooks and middleware.

## Protected Routes

- `/` - Public home page
- `/flashcards` - Protected, requires authentication
- `/auth/sign-in` and `/auth/sign-up` - Clerk authentication pages

## User Roles

The application supports three user roles:
- `student` (default)
- `teacher`
- `admin`

Roles are stored in both MongoDB and Clerk's public metadata.
