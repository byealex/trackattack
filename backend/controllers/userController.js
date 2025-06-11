const userModel = require("../models/userModel");

function getUsers(req, res, next) {
    userModel.getUsers()
        .then(users => res.json(users))
        .catch(e => res.sendStatus(500));
}

function getUser(req, res, next) {
    const userId = req.params.id;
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
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
};