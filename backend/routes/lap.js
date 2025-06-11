const express = require("express");
const router = express.Router();
const lapController = require('../controllers/lapController')

router.get('/', lapController.getLaps);
router.get('/:lapId', lapController.getLapDetails);

module.exports = router;