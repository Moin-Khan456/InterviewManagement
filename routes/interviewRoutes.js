const express = require('express');
const router = express.Router();
const interviewController = require('../controller/InterviewController');

router.get('/', interviewController.getAllInterviews);
router.get('/:id', interviewController.getInterviewById);
router.post('/', interviewController.createInterview);
router.put('/:id', interviewController.updateInterview);
router.delete('/:id', interviewController.deleteInterview);
router.post('/delete/bulk', interviewController.bulkDeleteInterviews);

module.exports = router;
