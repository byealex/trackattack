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
    let sql = 'SELECT lap.*, user.username, game.name AS game_name, track.name AS track_name, track.layout_url AS track_layout ' +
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

// let getFastestLapsByTrackId = (trackId, limit=1) => new Promise((resolve, reject) => {
//     let sql = 'SELECT lap.*, user.username, game.name AS game_name, track.name AS track_name, track.layout_url AS track_layout ' +
//         'FROM lap ' +
//         'JOIN user ON lap.user_id = user.id ' +
//         'JOIN game ON lap.game_id = game.id ' +
//         'JOIN track ON lap.track_id = track.id ' +
//         'WHERE track.id = ' + db.escape(parseInt(trackId)) + ' ' +
//         'ORDER BY lap.lap_time ASC ' +
//         `LIMIT ${db.escape(parseInt(limit))}`;
//
//     db.query(sql, function(err, result, fields) {
//         if(err) {
//             reject(err)
//         } else {
//             resolve(result[0])
//         }
//     })
// })

let getRecentLaps = (limit) => new Promise((resolve, reject) => {
    let sql = 'SELECT lap.*, user.username, game.name AS game_name, track.name AS track_name, track.layout_url AS track_layout ' +
        'FROM lap ' +
        'JOIN user ON lap.user_id = user.id ' +
        'JOIN game ON lap.game_id = game.id ' +
        'JOIN track ON lap.track_id = track.id ' +
        ' ORDER BY lap.created_at DESC ' +
        'LIMIT ' + db.escape(limit);

    console.log('RECENT LAPS: ' + sql)

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

let getRecentLapsByUser = (userId, limit) => new Promise((resolve, reject) => {
    let sql = 'SELECT lap.*, user.username, game.name AS game_name, track.name AS track_name ' +
        'FROM lap ' +
        'JOIN user ON lap.user_id = user.id ' +
        'JOIN game ON lap.game_id = game.id ' +
        'JOIN track ON lap.track_id = track.id ' +
        'WHERE user.id = ' + db.escape(userId) +
        ' ORDER BY lap.created_at DESC ' +
        'LIMIT ' + db.escape(limit);

    console.log('RECENT LAPS: ' + sql)

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

let getRecentLapsByTrack = (trackId, limit=3) => new Promise((resolve, reject) => {
    let sql = 'SELECT lap.*, user.username, game.name AS game_name ' +
        'FROM lap ' +
        'JOIN user ON lap.user_id = user.id ' +
        'JOIN game ON lap.game_id = game.id ' +
        'WHERE lap.track_id = ' + db.escape(parseInt(trackId)) +
        ' ORDER BY lap.created_at DESC ' +
        'LIMIT ' + db.escape(limit);

    console.log('RECENT LAPS: ' + sql)

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

// let getRecentLapsByUserAndTrack = (userId, trackId, limit=3) => new Promise((resolve, reject) => {
//     let sql = 'SELECT lap.*, track.name AS track_name, game.name AS game_name ' +
//         'FROM lap ' +
//         'JOIN user ON lap.user_id = user.id ' +
//         'JOIN track ON lap.track_id = track.id ' +
//         'JOIN game ON lap.game_id = game.id ' +
//         'WHERE ' +
//         'user.id = ' + db.escape(parseInt(userId)) +
//         ' AND track.id = ' + db.escape(parseInt(trackId)) +
//         'ORDER BY `lap`.`track_id` DESC LIMIT 3;'
//
//     console.log('RECENT LAPS: ' + sql)
//
//     db.query(sql, function(err, result, fields) {
//         if(err) {
//             reject(err)
//         } else {
//             resolve(result)
//         }
//     })
// })

let getLeaderboardByTrack = (trackId, limit=3) => new Promise((resolve, reject) => {
    let sql = 'SELECT lap.*, user.username, game.name AS game_name ' +
        'FROM lap ' +
        'JOIN user ON lap.user_id = user.id ' +
        'JOIN game ON lap.game_id = game.id ' +
        'WHERE lap.track_id = ' + db.escape(parseInt(trackId)) +
        ' ORDER BY lap.lap_time ASC ' +
        'LIMIT ' + db.escape(limit);

    console.log('FASTEST LAPS/LEADERBOARD: ' + sql)

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

let createLap = (lapData) => new Promise((resolve, reject) => {
    const verified = lapData.media_url ? 1 : 0;

    let sql = 'INSERT INTO lap (lap_time, type, car, setup_type, setup_notes, media_url, verified, user_id, game_id, track_id) ' +
        'VALUES (' +
        db.escape(lapData.lap_time) + ", " +
        db.escape(lapData.type) + ", " +
        (lapData.car ? db.escape(lapData.car) : 'NULL') + ", " +
        db.escape(lapData.setup_type) + ", " +
        (lapData.setup_notes ? db.escape(lapData.setup_notes) : 'NULL') + ", " +
        (lapData.media_url ? db.escape(lapData.media_url) : 'NULL') + ", " +
        db.escape(verified) + ", " +
        db.escape(lapData.user_id) + ", " +
        db.escape(lapData.game_id) + ", " +
        db.escape(lapData.track_id) + ')';

    console.log(sql);

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve({id: result.insertId});
        }
    })
})

let updateLap = (lapId, lapData) => new Promise((resolve, reject) => {
    const verified = lapData.media_url ? 1 : 0;

    const sql = 'UPDATE lap SET ' +
        'lap_time = ' + db.escape(lapData.lap_time) + ', ' +
        'type = ' + db.escape(lapData.type) + ', ' +
        'car = ' + (lapData.car ? db.escape(lapData.car) : 'NULL') + ', ' +
        'setup_type = ' + db.escape(lapData.setup_type) + ', ' +
        'setup_notes = ' + (lapData.setup_notes ? db.escape(lapData.setup_notes) : 'NULL') + ', ' +
        'media_url = ' + (lapData.media_url ? db.escape(lapData.media_url) : 'NULL') + ', ' +
        'verified = ' + db.escape(verified) + ', ' +
        'user_id = ' + db.escape(lapData.user_id) + ', ' +
        'game_id = ' + db.escape(lapData.game_id) + ', ' +
        'track_id = ' + db.escape(lapData.track_id) + ' ' +
        'WHERE id = ' + db.escape(parseInt(lapId));

    console.log(sql);

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            console.log('result[0]: ', result[0])
            console.log('result', result)
            resolve({id: lapId});
        }
    })
})

let deleteLap = (id) => new Promise((resolve, reject) => {
    let sql = `DELETE FROM lap WHERE id = ${db.escape(id)}`;

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result);
        }
    })
})

module.exports = {
    getLaps,
    getLapDetails,
    getRecentLaps,
    getRecentLapsByUser,
    getRecentLapsByTrack,
    // getRecentLapsByUserAndTrack,
    getLeaderboardByTrack,
    createLap,
    updateLap,
    deleteLap
}