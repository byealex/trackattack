const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

async function checkPassword(password, hash) {
    return await bcrypt.compare(password, hash);
}

async function authenticateUser({username, password}, users, res) {
    const user = users.find(u => {
        return u.username === username
    })

    if (user && await checkPassword(password, user.password)) {
        const accessToken = jwt.sign({id: user.id, username: user.username}, ACCESS_TOKEN_SECRET, {expiresIn: "1h"});
        // res.cookie("accessToken", accessToken);
        console.log('successfully logged in');
        res.json({
            message: 'success',
            token: accessToken,
            user: {
                id: user.id,
                username: user.username
            }});
        // res.redirect("/" + user.id);
    } else {
        res.send("Username or password are incorrect.");
    }
}

function authenticateJWT(req, res, next) {
    // Skip auth for static files
    if (req.path.startsWith('/uploads')) {
        return next();
    }

    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
        // user here is the payload of the token
        jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({ error: 'Invalid token' });
            }

            console.log(user);
            // creates a new property user to the req object
            // so later, current logged-in user can be accessed with req.user
            req.user = user;
            console.log("logged in user id: " + user.id);
            console.log("type of logged in user id: " + typeof(user.id));
            next();
        })
    } else {
        res.status(401).json({ error: 'Unauthorized' });
        res.redirect('/login')
    }
}


module.exports = {
    authenticateUser,
    authenticateJWT,
}