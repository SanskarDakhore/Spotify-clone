const mongoose = require("mongoose");

const song = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    thumbnail: {
        type: String,
        required: true,
    },
    track: {
        type: String,
        required: true,
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    album: {
        type: String,
        required: false,
    },
    duration: {
        type: Number, // in seconds
        required: true,
    },
    genre: {
        type: String,
        required: false,
    }
}, { timestamps: true });

const SongModel = mongoose.model("song", song);

module.exports = SongModel;