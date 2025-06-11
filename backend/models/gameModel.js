const db = require("../services/database").config;

let getGames = () => new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM game';

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err);
        } else {
            resolve(result);
        }
    })
})

let getGame = () => new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM game WHERE id = ${db.escape(1)}';

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err);
        } else {
            resolve(result);
        }
    })
})

module.exports = {
    getGames,
    getGame
}