const trackModel = require('../models/trackModel');

function getTracks(req, res, next) {
    trackModel.getTracks()
        .then(tracks => res.send(tracks))
        .catch(err => res.sendStatus(500))
}

module.exports = {
    getTracks
}