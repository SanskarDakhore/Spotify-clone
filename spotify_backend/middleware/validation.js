const { body, validationResult } = require('express-validator');

// Validation rules for user registration
const validateUserRegistration = [
    body('firstName')
        .notEmpty()
        .withMessage('First name is required')
        .isLength({ min: 2 })
        .withMessage('First name must be at least 2 characters long'),
    
    body('lastName')
        .optional()
        .isLength({ min: 2 })
        .withMessage('Last name must be at least 2 characters long'),
    
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),
    
    body('userName')
        .notEmpty()
        .withMessage('Username is required')
        .isLength({ min: 3 })
        .withMessage('Username must be at least 3 characters long'),
    
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
];

// Validation rules for user login
const validateUserLogin = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),
    
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

// Validation rules for song creation
const validateSong = [
    body('name')
        .notEmpty()
        .withMessage('Song name is required'),
    
    body('thumbnail')
        .notEmpty()
        .withMessage('Thumbnail is required'),
    
    body('track')
        .notEmpty()
        .withMessage('Track URL is required'),
    
    body('artist')
        .notEmpty()
        .withMessage('Artist ID is required'),
    
    body('duration')
        .isNumeric()
        .withMessage('Duration must be a number')
        .custom(value => value > 0)
        .withMessage('Duration must be greater than 0')
];

// Validation rules for playlist creation
const validatePlaylist = [
    body('name')
        .notEmpty()
        .withMessage('Playlist name is required'),
    
    body('thumbnail')
        .notEmpty()
        .withMessage('Thumbnail is required'),
    
    body('owner')
        .notEmpty()
        .withMessage('Owner ID is required')
];

// Validation result handler
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array()
        });
    }
    next();
};

module.exports = {
    validateUserRegistration,
    validateUserLogin,
    validateSong,
    validatePlaylist,
    handleValidationErrors
};