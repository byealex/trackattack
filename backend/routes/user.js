const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authenticationService = require("../services/authentication");

router.use(authenticationService.authenticateJWT);

router.get("/", userController.getUsers);
router.get('/profile', userController.getProfile);
router.get("/:id", userController.getUser);

router.post('/:id/edit', userController.updateUser);
router.post('/:id/delete', userController.deleteUser);

module.exports = router;