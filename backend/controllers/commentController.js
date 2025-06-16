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
            const newCommentId = result.insertId;
            commentModel.getCommentById(newCommentId)
                .then(fullComment => {
                    console.log('🔁 Emitting newComment:', fullComment);
                    socket.getIO().emit('newComment', fullComment)
                    res.status(201).json(fullComment);
                }
            ).catch()
        })
        .catch(err => res.sendStatus(500));
}

function updateComment(req, res, next) {
    const commentId = req.params.id;
    const commentData = req.body;
    const userId = req.user.id;
    commentModel.updateComment(commentId, userId, commentData)
        .then(() => {
            commentModel.getCommentById(commentId)
                .then(updatedComment => {
                console.log('🔁 Emitting updateComment:', updatedComment);
                socket.getIO().emit('updateComment', updatedComment);
                res.status(200).json(updatedComment);
            })
                .catch(e => {
                    console.error(e);
                    res.sendStatus(500);
                }); // get the full updated row
        })
        .catch(e => {
            console.error(e);
            res.sendStatus(500);
        });
}

function deleteComment(req, res, next) {
    const commentId = req.params.id;
    commentModel.deleteComment(commentId)
        .then((result) => {
            socket.getIO().emit('deleteComment', parseInt(commentId));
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