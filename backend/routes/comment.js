const express = require("express");
const router = express.Router();
const commentController = require('../controllers/commentController')
const authenticationService = require("../services/authentication");

router.use(authenticationService.authenticateJWT);

router.get('/laps/:lapId/comments', commentController.getComments);

router.post('/laps/:lapId/comments', commentController.createComment);
router.put('/comments/:id', commentController.updateComment);
router.delete('/comments/:id', commentController.deleteComment);

module.exports = router;