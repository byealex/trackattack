const express = require("express");
const router = express.Router();
const userController = require('../controllers/userController');
const gameController = require("../controllers/gameController");

router.get('/', gameController.getGames);
router.get('/games', gameController.getGames);

router.post('/register', userController.createUser);
router.post('/login', userController.handleLogin);

module.exports = router;