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

let createComment = (commentData) => new Promise((resolve, reject) => {
    let sql = `INSERT INTO user (content, user_id, lap_id) VALUES (` +
        db.escape(commentData.content) + ", " +
        db.escape(commentData.user_id) + ", " +
        db.escape(commentData.lap_id) + ')';

    console.log(sql);

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve({id: result.insertId});
        }
    })
})

let updateComment = (id, commentData) => new Promise((resolve, reject) => {
    let sql = `UPDATE user SET` +
        'content = ' + db.escape(commentData.content) + ", " +
        'user_id = ' + db.escape(commentData.user_id) + ", " +
        'lap_id = ' + db.escape(commentData.password) +
        'WHERE id = ' + db.escape(id);

    console.log(sql);

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result);
        }
    })
})

let deleteComment = (id) => new Promise((resolve, reject) => {
    let sql = `DELETE FROM comment WHERE id = ${db.escape(id)}`;

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result);
        }
    })
})

module.exports = {
    getComments,
    createComment,
    updateComment,
    deleteComment
}