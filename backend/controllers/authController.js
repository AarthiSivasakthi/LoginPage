
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// USERNAME VALIDATION
const validateUsername = (username) => {
    return /^[A-Za-z]{3,30}$/.test(username);
};

// PASSWORD VALIDATION
const validatePassword = (password) => {
    const passwordPattern =
        /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])\S{9,12}$/;

    return passwordPattern.test(password);
};

// GENERATE JWT TOKEN
const generateToken = (user) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing from .env");
    }

    return jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required."
            });
        }

        const cleanUsername = username.trim();

        if (!validateUsername(cleanUsername)) {
            return res.status(400).json({
                message: "Username must contain only letters and be 3–30 characters long."
            });
        }

        if (!validatePassword(password)) {
            return res.status(400).json({
                message: "Password must be 9–12 characters and contain at least one letter, one number and one special symbol. Spaces are not allowed."
            });
        }

        // Check existing username
        const existingUser = await User.findOne({
            username: cleanUsername
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Username already exists. Please choose another."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user in MongoDB
        const user = await User.create({
            username: cleanUsername,
            password: hashedPassword
        });

        // Generate token
        const token = generateToken(user);

        return res.status(201).json({
            message: "Registration successful!",
            user: {
                id: user._id,
                username: user.username
            },
            token
        });

    } catch (error) {
        console.error("Registration Error:", error);

        return res.status(500).json({
            message: "Registration failed. Please try again."
        });
    }
};

// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required."
            });
        }

        const cleanUsername = username.trim();

        if (!validateUsername(cleanUsername)) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        // Find user in MongoDB
        const user = await User.findOne({
            username: cleanUsername
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        // Generate token
        const token = generateToken(user);

        return res.status(200).json({
            message: "Login successful!",
            user: {
                id: user._id,
                username: user.username
            },
            token
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Login failed. Please try again."
        });
    }
};

// LOGOUT USER
const logoutUser = (req, res) => {
    return res.status(200).json({
        message: "You have logged out successfully."
    });
};

// EXPORT FUNCTIONS
module.exports = {
    registerUser,
    loginUser,
    logoutUser
};
