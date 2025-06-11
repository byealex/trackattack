const lapModel = require ('../models/lapModel')

function getLaps(req, res, next) {
    lapModel.getLaps()
        .then(laps => res.json(laps))
        .catch(e => res.sendStatus(500))
}

function getLapDetails(req, res, next) {
    const id = req.params.lapId;
    lapModel.getLapDetails(id)
        .then(lap => res.json(lap))
        .catch(err => res.sendStatus(500))
}

module.exports = {
    getLaps,
    getLapDetails
}