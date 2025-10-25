# Spotify Clone

This is a Spotify clone application with a React frontend and Node.js/Express backend.

## Project Structure

- `spotify_backend`: Contains the backend API built with Node.js, Express, and MongoDB

## Backend

The backend is built with:
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Passport.js for middleware authentication

### Backend Features

- User authentication (registration and login)
- Song management (CRUD operations)
- Playlist management (CRUD operations, add/remove songs)
- User profile management
- Error handling and validation

### Getting Started with Backend

1. Navigate to the backend directory:
   ```
   cd spotify_backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables (refer to `spotify_backend/.env.example`)

4. Start the development server:
   ```
   npm run dev
   ```

The backend server will start on port 8000 by default.

For detailed backend documentation, see [spotify_backend/README.md](spotify_backend/README.md).
