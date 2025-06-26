const db = require("../services/database").config;

let getTracks = () => new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM track';

    // console.log(sql)

    db.query(sql, function (err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

let getTrack = (id) => new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM track ' +
        `WHERE id = ${db.escape(parseInt(id))}`;

    // console.log(sql)

    db.query(sql, function (err, result, fields) {
        if(err) {
            reject(err)
        } else {
            const track = result[0];

            let sqlGame = 'SELECT game.* ' +
                'FROM game_track ' +
                'JOIN game ON game.id = game_id ' +
                `WHERE game_track.track_id = ${db.escape(parseInt(id))}`;

            db.query(sqlGame, function (err, result, fields) {
                if(err) {
                    reject(err)
                } else {
                    track.games = result; // attach games to the track object
                    resolve(track)
                }
            })
        }
    })
})

module.exports = {
    getTracks,
    getTrack
}