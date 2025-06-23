const bcrypt = require("bcrypt");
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

let getUser = (id) => new Promise((resolve, reject) => {
    let sql = `SELECT * FROM user WHERE id = ${db.escape(id)}`;

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result[0]);
        }
    })
})

let createUser = (userData) => new Promise(async(resolve, reject) => {
    userData.password = await bcrypt.hash(userData.password, 10);
    let sql = `INSERT INTO user (username, email, password) VALUES (` +
        db.escape(userData.username) + ", " +
        db.escape(userData.email) + ", " +
        db.escape(userData.password) + ')';

    // console.log(sql);

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve({id: result.insertId});
        }
    })
})

let updateUser = (id, userData) => new Promise(async(resolve, reject) => {
    userData.password = await bcrypt.hash(userData.password, 10);

    // Build base SQL
    let sql = `UPDATE user SET 
            username = ${db.escape(userData.username)},
            email = ${db.escape(userData.email)},
            password = ${db.escape(userData.password)}`;

    // If an image path exists, include it in the update
    if (userData.profile_image_url) {
        sql += `, profile_image_url = ${db.escape(userData.profile_image_url)}`;
    }

    sql += ` WHERE id = ${db.escape(parseInt(id))}`;

    // console.log(sql);

    db.query(sql, function(err, result, fields) {
        if(err) {
            reject(err)
        } else {
            resolve(result);
        }
    })
})

let deleteUser = (id) => new Promise((resolve, reject) => {
    let sql = `DELETE FROM user WHERE id = ${db.escape(parseInt(id))}`;

    // console.log(sql)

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
    getUser,
    createUser,
    updateUser,
    deleteUser
}