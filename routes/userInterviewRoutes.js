const express = require('express');
const router = express.Router();
const userInterviewController = require('../controller/userInterviewController');
const validateToken = require('../middleware/tokenValidator');

// All routes require token validation
router.use(validateToken);

// Get user's interviews
router.get('/my-interviews', userInterviewController.getUserInterviews);

// User submits interview data
router.post('/submit-interview', userInterviewController.submitInterviewData);

// User updates their interview
router.put('/interviews/:id', userInterviewController.updateUserInterview);

// User deletes their interview
router.delete('/interviews/:id', userInterviewController.deleteUserInterview);

module.exports = router;
