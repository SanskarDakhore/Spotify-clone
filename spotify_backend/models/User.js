const mongoose = require("mongoose")

const user = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    userName: {
        type: String,
        required: true,
        unique: true,
    },
    likedSongs: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "song"
        }
    ],
    likedPlaylists: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Playlist"
        }
    ],
    subscribedArtists: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user"
        }
    ],
}, { timestamps: true });

const userModel = mongoose.model("user", user);

module.exports = userModel;