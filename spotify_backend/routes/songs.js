const express = require('express');
const router = express.Router();
const Song = require('../models/song');
const { validateSong, handleValidationErrors } = require('../middleware/validation');
const passport = require('passport');

// GET all songs
router.get('/', async (req, res) => {
    try {
        const songs = await Song.find().populate('artist', 'firstName lastName userName');
        res.status(200).json(songs);
    } catch (error) {
        console.error('Error fetching songs:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET a single song by ID
router.get('/:id', async (req, res) => {
    try {
        const song = await Song.findById(req.params.id).populate('artist', 'firstName lastName userName');
        if (!song) {
            return res.status(404).json({ error: 'Song not found' });
        }
        res.status(200).json(song);
    } catch (error) {
        console.error('Error fetching song:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST create a new song (protected route)
router.post('/', 
    passport.authenticate('jwt', { session: false }),
    validateSong,
    handleValidationErrors,
    async (req, res) => {
        try {
            const song = new Song(req.body);
            await song.save();
            res.status(201).json(song);
        } catch (error) {
            console.error('Error creating song:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// PUT update a song (protected route)
router.put('/:id',
    passport.authenticate('jwt', { session: false }),
    validateSong,
    handleValidationErrors,
    async (req, res) => {
        try {
            const song = await Song.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );
            if (!song) {
                return res.status(404).json({ error: 'Song not found' });
            }
            res.status(200).json(song);
        } catch (error) {
            console.error('Error updating song:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// DELETE a song (protected route)
router.delete('/:id',
    passport.authenticate('jwt', { session: false }),
    async (req, res) => {
        try {
            const song = await Song.findByIdAndDelete(req.params.id);
            if (!song) {
                return res.status(404).json({ error: 'Song not found' });
            }
            res.status(200).json({ message: 'Song deleted successfully' });
        } catch (error) {
            console.error('Error deleting song:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

module.exports = router;