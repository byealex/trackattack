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
        console.log('successfully logged in');
        res.json({
            message: 'success',
            token: accessToken,
            user: {
                id: user.id,
                username: user.username
            }});
    } else {
        res.send("Username or password are incorrect.");
    }
}

function authenticateJWT(req, res, next) {
    // Skip auth for public static files (e.g., profile pics)
    // These are user-related but intentionally public and should be accessible
    // without requiring login (e.g., for lap detail pages etc.)
    if (req.path.startsWith('/uploads')) {
        return next();
    }

    // Get the Authorization header from the incoming request
    const authHeader = req.headers['authorization'];

    // Extract the token part from the header (e.g., from "Bearer <token>")
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
        // user here is the payload of the token
        jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({ error: 'Invalid token' });
            }

            // creates a new property user to the req object
            // so later, current logged-in user can be accessed with req.user
            req.user = user;
            next();
        })
    } else {
        res.status(401).json({ error: 'Unauthorized' });
    }
}

module.exports = {
    authenticateUser,
    authenticateJWT,
}