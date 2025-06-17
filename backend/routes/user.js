const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authenticationService = require("../services/authentication");

const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); // auto-generates random filenames

router.use(authenticationService.authenticateJWT);

router.get("/", userController.getUsers);
router.get('/profile', userController.getProfile);
router.get("/:id", userController.getUser);

router.post('/:id/edit', upload.single('profile_image'), userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;