const userModel = require("../models/userModel");

function getUsers(req, res, next) {
    userModel.getUsers()
        .then(users => res.send(users))
        .catch(e => res.sendStatus(e));
}

function getUser(req, res, next) {
    userModel.getUser()
        .then(user => res.send(user))
        .catch(e => res.sendStatus(e))
}

module.exports = {
    getUsers,
    getUser
}