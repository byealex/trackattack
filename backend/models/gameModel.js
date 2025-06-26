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

// not actually needed, but it's there just in case
let getGame = (id) => new Promise((resolve, reject) => {
    let sql = `SELECT * FROM game WHERE id = ${db.escape(parseInt(id))}`;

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