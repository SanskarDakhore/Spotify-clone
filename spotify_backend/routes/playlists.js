const express = require('express');
const router = express.Router();
const Playlist = require('../models/playlist');
const Song = require('../models/song');
const User = require('../models/User');
const { validatePlaylist, handleValidationErrors } = require('../middleware/validation');
const passport = require('passport');

// GET all playlists
router.get('/', async (req, res) => {
    try {
        const playlists = await Playlist.find()
            .populate('owner', 'firstName lastName userName')
            .populate('songs', 'name thumbnail duration');
        res.status(200).json(playlists);
    } catch (error) {
        console.error('Error fetching playlists:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET a single playlist by ID
router.get('/:id', async (req, res) => {
    try {
        const playlist = await Playlist.findById(req.params.id)
            .populate('owner', 'firstName lastName userName')
            .populate('songs', 'name thumbnail duration')
            .populate('collaborators', 'firstName lastName userName');
        
        if (!playlist) {
            return res.status(404).json({ error: 'Playlist not found' });
        }
        res.status(200).json(playlist);
    } catch (error) {
        console.error('Error fetching playlist:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST create a new playlist (protected route)
router.post('/',
    passport.authenticate('jwt', { session: false }),
    validatePlaylist,
    handleValidationErrors,
    async (req, res) => {
        try {
            const playlist = new Playlist(req.body);
            await playlist.save();
            
            // Populate the response
            const populatedPlaylist = await Playlist.findById(playlist._id)
                .populate('owner', 'firstName lastName userName')
                .populate('songs', 'name thumbnail duration')
                .populate('collaborators', 'firstName lastName userName');
                
            res.status(201).json(populatedPlaylist);
        } catch (error) {
            console.error('Error creating playlist:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// PUT update a playlist (protected route)
router.put('/:id',
    passport.authenticate('jwt', { session: false }),
    validatePlaylist,
    handleValidationErrors,
    async (req, res) => {
        try {
            const playlist = await Playlist.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            )
            .populate('owner', 'firstName lastName userName')
            .populate('songs', 'name thumbnail duration')
            .populate('collaborators', 'firstName lastName userName');
            
            if (!playlist) {
                return res.status(404).json({ error: 'Playlist not found' });
            }
            res.status(200).json(playlist);
        } catch (error) {
            console.error('Error updating playlist:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// DELETE a playlist (protected route)
router.delete('/:id',
    passport.authenticate('jwt', { session: false }),
    async (req, res) => {
        try {
            const playlist = await Playlist.findByIdAndDelete(req.params.id);
            if (!playlist) {
                return res.status(404).json({ error: 'Playlist not found' });
            }
            res.status(200).json({ message: 'Playlist deleted successfully' });
        } catch (error) {
            console.error('Error deleting playlist:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// POST add a song to a playlist (protected route)
router.post('/:id/songs/:songId',
    passport.authenticate('jwt', { session: false }),
    async (req, res) => {
        try {
            const playlist = await Playlist.findById(req.params.id);
            if (!playlist) {
                return res.status(404).json({ error: 'Playlist not found' });
            }
            
            // Check if song exists
            const song = await Song.findById(req.params.songId);
            if (!song) {
                return res.status(404).json({ error: 'Song not found' });
            }
            
            // Check if song is already in playlist
            if (playlist.songs.includes(req.params.songId)) {
                return res.status(400).json({ error: 'Song already in playlist' });
            }
            
            // Add song to playlist
            playlist.songs.push(req.params.songId);
            await playlist.save();
            
            // Populate the response
            const populatedPlaylist = await Playlist.findById(playlist._id)
                .populate('owner', 'firstName lastName userName')
                .populate('songs', 'name thumbnail duration')
                .populate('collaborators', 'firstName lastName userName');
                
            res.status(200).json(populatedPlaylist);
        } catch (error) {
            console.error('Error adding song to playlist:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// DELETE remove a song from a playlist (protected route)
router.delete('/:id/songs/:songId',
    passport.authenticate('jwt', { session: false }),
    async (req, res) => {
        try {
            const playlist = await Playlist.findById(req.params.id);
            if (!playlist) {
                return res.status(404).json({ error: 'Playlist not found' });
            }
            
            // Check if song is in playlist
            if (!playlist.songs.includes(req.params.songId)) {
                return res.status(400).json({ error: 'Song not in playlist' });
            }
            
            // Remove song from playlist
            playlist.songs = playlist.songs.filter(songId => songId.toString() !== req.params.songId);
            await playlist.save();
            
            // Populate the response
            const populatedPlaylist = await Playlist.findById(playlist._id)
                .populate('owner', 'firstName lastName userName')
                .populate('songs', 'name thumbnail duration')
                .populate('collaborators', 'firstName lastName userName');
                
            res.status(200).json(populatedPlaylist);
        } catch (error) {
            console.error('Error removing song from playlist:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

module.exports = router;