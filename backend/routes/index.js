const express = require("express");
const router = express.Router();
const userController = require('../controllers/userController');
const gameController = require("../controllers/gameController");
const lapController = require("../controllers/lapController");

router.get('/', lapController.getHomePageFeed);
router.get('/games', gameController.getGames);

router.post('/register', userController.createUser);
router.post('/login', userController.handleLogin);

module.exports = router;