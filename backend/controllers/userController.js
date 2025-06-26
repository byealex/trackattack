const userModel = require("../models/userModel");
const authenticationService = require("../services/authentication");
const lapModel = require("../models/lapModel");

function handleLogin(req, res, next) {
    userModel.getUsers()
        .then((users) => {
            authenticationService.authenticateUser(req.body, users, res);
        })
        .catch((err) => {
            next(err)
        })
}

// Retrieve logged-in user's profile along with recent lap submissions
async function getProfile(req, res, next) {
    const id = req.user.id;

    try {
        const user = await userModel.getUser(id);

        // Fetch recent laps of the logged-in user and append it to the user object
        user.laps = await lapModel.getRecentLapsByUser(id, 10);

        res.send(user);
    } catch (err) {
        console.error('Error in getUser:', err);
        res.sendStatus(500);
    }
}

function getUsers(req, res, next) {
    userModel.getUsers()
        .then(users => res.json(users))
        .catch(e => res.sendStatus(500));
}

async function getUser(req, res, next) {
    const userId = req.params.id;

    try {
        const user = await userModel.getUser(userId);
        if (!user || user.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.laps = await lapModel.getRecentLapsByUser(userId, 10);

        res.json(user);
    } catch (e) {
        console.error("getUser error:", e);
        res.sendStatus(500);
    }
}

// Create a new user (registration)
function createUser(req, res, next) {
    const userData = req.body;

    userModel.createUser(userData)
        .then(result => {
            res.status(201).json({ message: 'User created successfully' });
        })
        .catch(err => res.sendStatus(500));
}

// Update an existing user's details, including optional profile image
function updateUser(req, res, next) {
    const userId = req.params.id;
    const userData = req.body;

    // console.log('Incoming body:', req.body);
    // console.log('FILE:', req.file);

    // If a profile image was uploaded, update user's profile image URL accordingly
    if (req.file) {
        userData.profile_image_url = `/uploads/${req.file.filename}`;
    }

    userModel.updateUser(userId, userData)
        .then(result => {
            res.json({ message: 'User updated successfully' });
        })
        .catch(e => res.sendStatus(500));
}

function deleteUser(req, res, next) {
    const userId = req.params.id;

    userModel.deleteUser(userId)
        .then(result => {
            res.json({ message: 'User deleted successfully' });
        })
        .catch(e => res.sendStatus(500));
}

module.exports = {
    handleLogin,
    getProfile,
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
};