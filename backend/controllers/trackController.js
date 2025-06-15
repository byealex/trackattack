const trackModel = require('../models/trackModel');
const lapModel = require("../models/lapModel");

function getTracks(req, res, next) {
    trackModel.getTracks()
        .then(tracks => {
            lapModel.getLeaderboardByTrack()
            lapModel.getRecentLapsByTrack()
            res.send(tracks)
        })
        .catch(err => res.sendStatus(500))
}

async function getTrack(req, res, next) {
    const id = req.params.id;
    try {
        const track = await trackModel.getTrack(id);

        // Fetch related data in sequence
        // track.games = await trackModel.getTrackGames(id);
        track.leaderboard = await lapModel.getLeaderboardByTrack(id);
        track.recentLaps = await lapModel.getRecentLapsByTrack(id);

        res.send(track);
    } catch (err) {
        console.error('Error in getTrack:', err);
        res.sendStatus(500);
    }
}

module.exports = {
    getTracks,
    getTrack
}