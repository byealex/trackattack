const express = require("express");
const router = express.Router();
const trackController = require("../controllers/trackController");
const authenticationService = require("../services/authentication");

router.get('/', trackController.getTracks);

router.use(authenticationService.authenticateJWT);

router.get('/:id', trackController.getTrack);

module.exports = router;