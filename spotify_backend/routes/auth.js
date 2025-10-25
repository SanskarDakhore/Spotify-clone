const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Helper function to generate JWT token
const getToken = (user) => {
    const payload = {
        id: user._id,
        email: user.email
    };
    return jwt.sign(payload, process.env.JWT_SECRET || "yashkey", { expiresIn: "1d" });
};

// POST route to register a user
router.post("/register", async (req, res) => {
    try {
        // req body will be of the format [email,password,firstName,lastName,username]
        const { email, password, firstName, lastName, userName } = req.body;

        // Check if user already exists with the email
        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(403).json({ error: "A user with this email already exists" });
        }

        // Check if username is already taken
        const existingUsername = await User.findOne({ userName: userName });
        if (existingUsername) {
            return res.status(403).json({ error: "This username is already taken" });
        }

        // Create a new user in the DB
        // Do not store password in plain text
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUserData = {
            email,
            password: hashedPassword,
            firstName,
            lastName,
            userName
        };
        const newUser = await User.create(newUserData);

        // Create a token to return to the user
        const token = getToken(newUser);

        // Return the result to the user
        const userToReturn = { ...newUser.toJSON(), token };
        delete userToReturn.password;
        
        return res.status(200).json(userToReturn);
    } catch (error) {
        console.error("Error during registration:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
});

// POST route for user login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user exists with the email
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Check if password is correct
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Create a token to return to the user
        const token = getToken(user);

        // Return the result to the user
        const userToReturn = { ...user.toJSON(), token };
        delete userToReturn.password;
        
        return res.status(200).json(userToReturn);
    } catch (error) {
        console.error("Error during login:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;

