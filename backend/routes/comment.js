const express = require("express");
const router = express.Router();
const commentController = require('../controllers/commentController')
const authenticationService = require("../services/authentication");

router.use(authenticationService.authenticateJWT);

// router.get('/comments', commentController.getComments);
router.get('/laps/:lapId/comments', commentController.getComments);

router.post('/laps/:lapId/comments', commentController.createComment);
router.post('/comments/:id/edit', commentController.updateComment);
router.post('/comments/:id/delete', commentController.deleteComment);

module.exports = router;