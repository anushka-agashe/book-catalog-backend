const User = require("../models/userModel");
const createToken = require("../utils/token");


// Register User

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {

        const user = await User.registerUser(name, email, password);
        // Create Token
        const token = createToken(user._id);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            email: user.email,
            token
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Login User

const loginUser = async (req, res) => {
        const { email, password } = req.body;

    try {

        const user = await User.loginUser(email, password);
        // Create Token
        const token = createToken(user._id);
        res.status(200).json({
            success: true,
            message: "User loggedin successfully",
            email: user.email,
            token
        });
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
}

module.exports = { registerUser, loginUser };