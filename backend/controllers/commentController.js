const commentModel = require ('../models/commentModel')

function getComments(req, res, next) {
    commentModel.getComments()
        .then(comments => res.json(comments))
        .catch(err => res.sendStatus(500))
}

module.exports = {
    getComments
}