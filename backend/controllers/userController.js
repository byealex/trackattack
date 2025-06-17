const userModel = require("../models/userModel");
const authenticationService = require("../services/authentication");
const trackModel = require("../models/trackModel");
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

async function getProfile(req, res, next) {
    const id = req.user.id;
    try {
        const user = await userModel.getUser(id);

        // Fetch related data in sequence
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

function getUser(req, res, next) {
    const userId = parseInt(req.params.id);
    // const loggedInUserId = req.user.id;

    // console.log("Type of userId: " + typeof (userId));
    // console.log("Type of loggedInUserId: " + typeof(loggedInUserId));
    // potentially make a middleware out of this if
    // if (loggedInUserId !== userId) {
    //     return res.status(403).json({ message: "Forbidden: not your data." });
    // }

    userModel.getUser(userId)
        .then(user => {
            if (!user || user.length === 0) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.json(user[0]);
        })
        .catch(e => res.sendStatus(500));
}

function createUser(req, res, next) {
    const userData = req.body;
    userModel.createUser(userData)
        .then(result => {
            res.status(201).json({ message: 'User created successfully' });
        })
        .catch(err => res.sendStatus(500));
}

function updateUser(req, res, next) {
    const userId = req.params.id;
    const userData = req.body;

    console.log('Incoming body:', req.body);
    console.log('FILE:', req.file);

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