const gameModel = require('../models/gameModel');

function getGames(req, res, next) {
    gameModel.getGames()
        .then(games => res.send(games))
        .catch(err => res.sendStatus(500))
}

module.exports = {
    getGames
}