const lapModel = require ('../models/lapModel')

async function getHomePageFeed(req, res, next) {
    try {
        const recentLaps = await lapModel.getRecentLaps(10);
        const leaderBoardLaps = await lapModel.getLeaderboardByTrack(8, 1);

        res.json({recentLaps, leaderBoardLaps});
    } catch (e) {
        console.error('Update lap error:', e);
        res.sendStatus(500);
    }
    // lapModel.getRecentLaps(10)
    //     .then(laps => res.json(laps))
    //     .catch(e => res.sendStatus(500))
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

async function updateLap(req, res, next) {
    const lapId = req.params.id;
    const lapData = req.body;
    const userId = req.user.id;

    try {
        const lap = await lapModel.getLapDetails(lapId);

        console.log(lap.user_id)
        console.log(userId)
        if(lap.user_id === userId) {
            await lapModel.updateLap(lapId, lapData);
        }

        res.json({
            message: 'Lap updated successfully',
            id: lapId
        });
    } catch (e) {
        console.error('Update lap error:', e);
        res.sendStatus(500);
    }

    // lapModel.updateLap(lapId, lapData)
    //     .then(result => {
    //         res.json({
    //             message: 'Lap updated successfully',
    //             id: result
    //         });
    //     })
    //     .catch(e => res.sendStatus(500));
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