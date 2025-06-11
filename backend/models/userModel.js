const db = require("../services/database").config;

let getUsers = () => new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM user';

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err);
        } else {
            resolve(result);
        }
    })
})

let getUser = () => new Promise((resolve, reject) => {
    let sql = `SELECT * FROM user WHERE id = ${db.escape(2)}`;

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result);
        }
    })
})

module.exports = {
    getUsers,
    getUser
}