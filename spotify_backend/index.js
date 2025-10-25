// Import required modules
const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
require("dotenv").config();
const User = require("./models/User.js");
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth');
const songRoutes = require('./routes/songs');
const playlistRoutes = require('./routes/playlists');

// Initialize express app
const app = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
const mongoURI = `mongodb+srv://yashd:${process.env.MONGO_PASSWORD}@spotifydb.b6mkhvt.mongodb.net/spotify_db?retryWrites=true&w=majority&appName=SpotifyDB`;

mongoose.connect(mongoURI)
    .then(() => {
        console.log("Connected to MongoDB! Database = spotify_db");
    })
    .catch((err) => {
        console.error("Error while connecting to MongoDB:", err);
        process.exit(1); // Exit if cannot connect to database
    });

// Setup passport JWT
let opts = {};
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = process.env.JWT_SECRET || "yashkey";

passport.use(new JwtStrategy(opts, async function(jwt_payload, done) {
    try {
        const user = await User.findById(jwt_payload.id);
        if (user) {
            return done(null, user);
        } else {
            return done(null, false);
        }
    } catch (error) {
        return done(error, false);
    }
}));

app.use(passport.initialize());

// Routes
app.get("/", (req, res) => {
    res.status(200).json({ 
        message: "Welcome to Spotify Clone API", 
        version: "1.0.0" 
    });
});

// API Routes
app.use('/auth', authRoutes);
app.use('/songs', songRoutes);
app.use('/playlists', playlistRoutes);

// Error handling middleware (should be last)
app.use(errorHandler);

// Start server
app.listen(port, () => {
    console.log(`Spotify Clone API is running on port ${port}`);
});