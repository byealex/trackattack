const commentModel = require ('../models/commentModel')
const lapModel = require("../models/lapModel");

function getComments(req, res, next) {
    commentModel.getComments()
        .then(comments => res.json(comments))
        .catch(err => res.sendStatus(500))
}

function createComment(req, res, next) {
    const commentData = req.body;
    lapModel.createLap(commentData)
        .then(result => {
            res.status(201).json({ message: 'Comment created successfully' });
        })
        .catch(err => res.sendStatus(500));
}

function updateComment(req, res, next) {
    const commentId = req.params.id;
    const commentData = req.body;
    lapModel.updateLap(commentId, commentData)
        .then(result => {
            res.json({ message: 'Comment updated successfully' });
        })
        .catch(e => res.sendStatus(500));
}

function deleteComment(req, res, next) {
    const commentId = req.params.id;
    lapModel.deleteLap(commentId)
        .then(result => {
            res.json({ message: 'Comment deleted successfully' });
        })
        .catch(e => res.sendStatus(500));
}

module.exports = {
    getComments,
    createComment,
    updateComment,
    deleteComment
}