const db = require("../services/database").config;

let getLaps = () => new Promise((resolve, reject) => {
    let sql = 'SELECT * ' +
        'FROM lap';

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

let getLapDetails = (id) => new Promise((resolve, reject) => {
    let sql = 'SELECT lap.*, user.username, game.name AS game_name, track.name AS track_name ' +
        'FROM lap ' +
        'JOIN user ON lap.user_id = user.id ' +
        'JOIN game ON lap.game_id = game.id ' +
        'JOIN track ON lap.track_id = track.id ' +
        'WHERE lap.id = ' + db.escape(parseInt(id));

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result[0])
        }
    })
})

module.exports = {
    getLaps,
    getLapDetails
}