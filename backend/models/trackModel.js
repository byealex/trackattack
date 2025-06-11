const db = require("../services/database").config;

let getTracks = () => new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM track';

    db.query(sql, function (err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

module.exports = {
    getTracks
}