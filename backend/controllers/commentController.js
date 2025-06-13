const commentModel = require ('../models/commentModel')
const socket = require("../services/socket");

function getComments(req, res, next) {
    const lapId = req.params.lapId;
    commentModel.getComments(lapId)
        .then(comments => res.json(comments))
        .catch(err => res.sendStatus(500))
}

function createComment(req, res, next) {
    const lapId = req.params.lapId;
    const userId = req.user.id;
    const commentData = req.body;
    commentModel.createComment(lapId, userId, commentData)
        .then(result => {
            const newComment = {
                id: result.insertId,
                username: req.user.username,
                ...commentData,
                user_id: userId,
                lap_id: lapId
            }
            console.log(commentData)
            console.log('🔁 Emitting newComment:', newComment);
            socket.getIO().emit('newComment', newComment)
            res.status(201).json(newComment);
        })
        .catch(err => res.sendStatus(500));
}

function updateComment(req, res, next) {
    const commentId = req.params.id;
    const commentData = req.body;
    const userId = req.user.id;
    commentModel.updateComment(commentId, userId, commentData)
        .then(result => {
            const updatedComment = {
                id: commentId,
                ...commentData
            }
            socket.getIO().emit('updateComment', updatedComment)
            res.json(updatedComment);
        })
        .catch(e => res.sendStatus(500));
}

function deleteComment(req, res, next) {
    const commentId = req.params.id;
    commentModel.deleteComment(commentId)
        .then(result => {
            socket.getIO().emit('deleteComment', commentId);
            res.json(result);
        })
        .catch(e => res.sendStatus(500));
}

module.exports = {
    getComments,
    createComment,
    updateComment,
    deleteComment
}