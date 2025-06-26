const commentModel = require ('../models/commentModel')
const socket = require("../services/socket");

// Fetches all comments for a specific lap
function getComments(req, res, next) {
    const lapId = req.params.lapId;

    commentModel.getComments(lapId)
        .then(comments => res.json(comments))
        .catch(err => res.sendStatus(500))
}

// Creates a new comment for a lap and broadcasts it via WebSocket
function createComment(req, res, next) {
    const lapId = req.params.lapId;
    const userId = req.user.id;
    const commentData = req.body;

    // Insert the new comment into the database
    commentModel.createComment(lapId, userId, commentData)
        .then(result => {
            const newCommentId = result.insertId;

            // Retrieve the newly created comment with full details
            commentModel.getCommentById(newCommentId)
                .then(fullComment => {
                    // console.log('🔁 Emitting newComment:', fullComment);

                    // Emit real-time notification to connected clients
                    socket.getIO().emit('newComment', fullComment)
                    res.status(201).json(fullComment);
                }
            ).catch(err => {
                console.error('Error fetching newly created comment:', err);
                res.sendStatus(500);
            })
        })
        .catch(err => res.sendStatus(500));
}

// Updates an existing comment and broadcasts the update via WebSocket
function updateComment(req, res, next) {
    const commentId = req.params.id;
    const commentData = req.body;
    const userId = req.user.id;

    // Update comment details in the database
    commentModel.updateComment(commentId, userId, commentData)
        .then(() => {
            // Fetch the updated comment for full details after update
            commentModel.getCommentById(commentId)
                .then(updatedComment => {
                // console.log('🔁 Emitting updateComment:', updatedComment);

                // Emit real-time notification to connected clients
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

// Deletes a comment and notifies connected clients via WebSocket
function deleteComment(req, res, next) {
    const commentId = req.params.id;

    // Delete the comment from the database
    commentModel.deleteComment(commentId)
        .then((result) => {
            // Notify connected clients about comment deletion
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