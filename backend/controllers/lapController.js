const lapModel = require ('../models/lapModel')

function getHomePageFeed(req, res, next) {
    lapModel.getRecentLaps(10)
        .then(laps => res.json(laps))
        .catch(e => res.sendStatus(500))
}

function getLaps(req, res, next) {
    lapModel.getLaps()
        .then(laps => res.json(laps))
        .catch(e => res.sendStatus(500))
}

function getLapDetails(req, res, next) {
    const id = req.params.id;
    lapModel.getLapDetails(id)
        .then(lap => res.json(lap))
        .catch(err => res.sendStatus(500))
}

function createLap(req, res, next) {
    const lapData = req.body;
    lapModel.createLap(lapData)
        .then(result => {
            res.status(201).json({
                message: 'Lap created successfully',
                id: result.id
            });
        })
        .catch(err => res.sendStatus(500));
}

function updateLap(req, res, next) {
    const lapId = req.params.id;
    const lapData = req.body;
    lapModel.updateLap(lapId, lapData)
        .then(result => {
            res.json({
                message: 'Lap updated successfully',
                id: result
            });
        })
        .catch(e => res.sendStatus(500));
}

function deleteLap(req, res, next) {
    const lapId = req.params.id;
    lapModel.deleteLap(lapId)
        .then(result => {
            res.json({ message: 'Lap deleted successfully' });
        })
        .catch(e => res.sendStatus(500));
}

module.exports = {
    getHomePageFeed,
    getLaps,
    getLapDetails,
    createLap,
    updateLap,
    deleteLap
}