const commentModel = require ('../models/commentModel')

function getComments(req, res, next) {
    commentModel.getComments()
        .then(comments => res.json(comments))
        .catch(err => res.sendStatus(500))
}

function createComment(req, res, next) {
    const lapId = req.params.lapId;
    const commentData = req.body;
    commentModel.createComment(lapId, commentData)
        .then(result => {
            res.status(201).json({ message: 'Comment created successfully' });
        })
        .catch(err => res.sendStatus(500));
}

function updateComment(req, res, next) {
    const commentId = req.params.id;
    const commentData = req.body;
    commentModel.updateComment(commentId, commentData)
        .then(result => {
            res.json({ message: 'Comment updated successfully' });
        })
        .catch(e => res.sendStatus(500));
}

function deleteComment(req, res, next) {
    const commentId = req.params.id;
    commentModel.deleteComment(commentId)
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