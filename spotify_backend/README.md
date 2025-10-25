# Spotify Clone Backend

This is the backend API for the Spotify Clone application built with Node.js, Express, and MongoDB.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB database (MongoDB Atlas or local instance)
- npm (Node Package Manager)

## Environment Configuration

Before running the application, you need to set up the environment variables.

1. Create a `.env` file in the root of the `spotify_backend` directory
2. Copy the contents from `.env.example` to your `.env` file
3. Update the values with your actual configuration

### Required Environment Variables

- `MONGO_PASSWORD`: Your MongoDB password for the database connection
- `JWT_SECRET`: Secret key for JWT token generation (use a strong, random string)
- `PORT`: Port on which the server will run (default: 8000)

Example `.env` file:
```
MONGO_PASSWORD=your_actual_mongodb_password
JWT_SECRET=your_strong_jwt_secret_key
PORT=8000
```

## Installation

1. Navigate to the backend directory:
   ```
   cd spotify_backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

   Or if you have nodemon installed:
   ```
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Songs
- `GET /songs` - Get all songs
- `GET /songs/:id` - Get a specific song
- `POST /songs` - Create a new song (requires authentication)
- `PUT /songs/:id` - Update a song (requires authentication)
- `DELETE /songs/:id` - Delete a song (requires authentication)

### Playlists
- `GET /playlists` - Get all playlists
- `GET /playlists/:id` - Get a specific playlist
- `POST /playlists` - Create a new playlist (requires authentication)
- `PUT /playlists/:id` - Update a playlist (requires authentication)
- `DELETE /playlists/:id` - Delete a playlist (requires authentication)
- `POST /playlists/:id/songs/:songId` - Add a song to a playlist (requires authentication)
- `DELETE /playlists/:id/songs/:songId` - Remove a song from a playlist (requires authentication)

## Database Models

### User
- firstName (String, required)
- lastName (String, optional)
- email (String, required, unique)
- password (String, required)
- userName (String, required, unique)
- likedSongs (Array of Song references)
- likedPlaylists (Array of Playlist references)
- subscribedArtists (Array of User references)

### Song
- name (String, required)
- thumbnail (String, required)
- track (String, required)
- artist (User reference, required)
- album (String, optional)
- duration (Number, required)
- genre (String, optional)

### Playlist
- name (String, required)
- thumbnail (String, required)
- owner (User reference, required)
- songs (Array of Song references)
- collaborators (Array of User references)
- visibility (String, enum: "public" | "private", default: "public")

## Authentication

This API uses JWT (JSON Web Tokens) for authentication. To access protected routes, include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Tokens are generated upon successful user registration or login.

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Database errors
- Authentication errors
- Resource not found errors

All errors are returned in a consistent format:
```json
{
  "success": false,
  "message": "Error message",
  "errors": ["Array of specific errors (if applicable)"]
}
```