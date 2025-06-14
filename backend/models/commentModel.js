const db = require("../services/database").config;

let getComments = (lapId) => new Promise((resolve, reject) => {
    let sql = 'SELECT comment.*, user.username ' +
        'FROM comment ' +
        'JOIN user ON comment.user_Id = user.id ' +
        `WHERE lap_id = ${db.escape(lapId)} ` +
        'ORDER BY created_at DESC';

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result)
        }
    })
})

let getCommentById = (id) => new Promise((resolve, reject) => {
    let sql = 'SELECT comment.*, user.username ' +
        'FROM comment ' +
        'JOIN user ON comment.user_Id = user.id ' +
        `WHERE comment.id = ${db.escape(id)}`;

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result[0])
        }
    })
})

let createComment = (lapId, userId, commentData) => new Promise((resolve, reject) => {
    let sql = `INSERT INTO comment (content, user_id, lap_id) VALUES (` +
        db.escape(commentData.content) + ", " +
        db.escape(userId) + ", " +
        db.escape(lapId) + ')';

    console.log(sql);

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result);
        }
    })
})

let updateComment = (id, user_id, commentData) => new Promise((resolve, reject) => {
    let sql = `UPDATE comment SET ` +
        'content = ' + db.escape(commentData.content) +
        // 'user_id = ' + db.escape(parseInt(user_id)) + ", " +
        // 'lap_id = ' + db.escape(commentData.lap_id) +
        ' WHERE id = ' + db.escape(parseInt(id)) + ' AND ' +
        'user_id = ' + db.escape(parseInt(user_id));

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
    getCommentById,
    createComment,
    updateComment,
    deleteComment
}