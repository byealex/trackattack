const express = require("express");
const router = express.Router();
const lapController = require('../controllers/lapController')
const authenticationService = require("../services/authentication");

router.use(authenticationService.authenticateJWT);

router.get('/', lapController.getHomePageFeed);
router.get('/:id', lapController.getLapDetails);

router.post('/newLap', lapController.createLap);
router.post('/:id/edit', lapController.updateLap);
router.post('/:id/delete', lapController.deleteLap);

module.exports = router;