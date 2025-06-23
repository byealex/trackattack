const express = require("express");
const router = express.Router();
const lapController = require('../controllers/lapController')
const authenticationService = require("../services/authentication");

router.use(authenticationService.authenticateJWT);

router.get('/:id', lapController.getLapDetails);

router.post('/newLap', lapController.createLap);
router.put('/:id', lapController.updateLap);
router.delete('/:id', lapController.deleteLap);

module.exports = router;