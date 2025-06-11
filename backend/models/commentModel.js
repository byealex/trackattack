const db = require("../services/database").config;

let getComments = () => new Promise((resolve, reject) => {
    let sql = 'SELECT comment.*, user.username ' +
        'FROM comment ' +
        'JOIN user ON comment.user_Id = user.id';

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

module.exports = {
    getComments
}