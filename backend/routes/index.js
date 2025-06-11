const express = require("express");
const router = express.Router();
const userController = require('../controllers/userController');
const gameController = require("../controllers/gameController");

// router.get("/", userController.getUsers);
router.get("/", userController.getUser);
router.get('/games', gameController.getGames);

module.exports = router;