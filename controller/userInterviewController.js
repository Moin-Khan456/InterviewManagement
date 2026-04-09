const Interview = require('../models/interview.js');

// Get all interviews for a particular user
exports.getUserInterviews = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;
    const { page = 1, limit = 5 } = req.query;
    
  const pageNum = Math.max(1, parseInt(page) || 1);
const limitNum = Math.max(1, parseInt(limit) || 5);

// Query interviews where interviewedBy matches user or createdBy matches user
const query = {
  $or: [
    { interviewedBy: req.user.email || req.user.name || userId },
    { createdBy: userId },
    { createdBy: req.user.email }
  ]
};

const totalItems = await Interview.countDocuments(query);
const totalPages = Math.ceil(totalItems / limitNum);
const startIndex = (pageNum - 1) * limitNum;

const interviews = await Interview.find(query)
  .sort({ interviewDate: -1 })
  .skip(startIndex)
  .limit(limitNum);

res.json({
  success: true,
  message: 'User interviews retrieved successfully',
  data: interviews,
  user: {
    userId,
    email: req.user.email,
    name: req.user.name
  },
  pagination: {
    page: pageNum,
    limit: limitNum,
    totalItems,
    totalPages,
    hasNextPage: pageNum < totalPages,
    hasPrevPage: pageNum > 1
  }
});
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user interviews',
      error: error.message
    });
  }
};

// User submits interview data
exports.submitInterviewData = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;
    const { name, positionRole, interviewDate, stage, questions, developerComments } = req.body;

   // Validation
if (!name || !positionRole || !interviewDate || !stage) {
  return res.status(400).json({
    success: false,
    message: 'Missing required fields: name, positionRole, interviewDate, stage'
  });
}

// Create interview with user info
const interview = new Interview({
  name,
  positionRole,
  interviewDate: new Date(interviewDate),
  stage,
  interviewedBy: req.user.email || req.user.name || userId,
  questions: questions || [],
  developerComments: developerComments || '',
  createdBy: userId,
  createdByEmail: req.user.email,
  createdByName: req.user.name
});

await interview.save();

res.status(201).json({
  success: true,
  message: 'Interview data submitted successfully',
  data: interview,
  submittedBy: {
    userId,
    email: req.user.email,
    name: req.user.name
  }
});
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error submitting interview data',
      error: error.message
    });
  }
};

// User updates their own interview
exports.updateUserInterview = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;
    const interviewId = req.params.id;
    const { name, positionRole, interviewDate, stage, questions, developerComments } = req.body;

   // Validation
if (!name || !positionRole || !interviewDate || !stage) {
  return res.status(400).json({
    success: false,
    message: 'Missing required fields'
  });
}

// Check if interview exists and belongs to user
const existingInterview = await Interview.findById(interviewId);
if (!existingInterview) {
  return res.status(404).json({
    success: false,
    message: 'Interview not found'
  });
}

// Verify user owns this interview
if (existingInterview.createdBy !== userId && existingInterview.createdByEmail !== req.user.email) {
  return res.status(403).json({
    success: false,
    message: 'You do not have permission to update this interview'
  });
}

const updatedInterview = await Interview.findByIdAndUpdate(
  interviewId,
  {
    name,
    positionRole,
    interviewDate: new Date(interviewDate),
    stage,
    questions: questions || [],
    developerComments: developerComments || '',
    updatedBy: userId,
    updatedAt: new Date()
  },
  { new: true, runValidators: true }
);

res.json({
  success: true,
  message: 'Interview updated successfully',
  data: updatedInterview,
  updatedBy: {
    userId,
    email: req.user.email,
    name: req.user.name
  }
});
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating interview',
      error: error.message
    });
  }
};

// User deletes their own interview
exports.deleteUserInterview = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;
    const interviewId = req.params.id;

    // Check if interview exists
    // Check if interview exists
const interview = await Interview.findById(interviewId);
if (!interview) {
  return res.status(404).json({
    success: false,
    message: 'Interview not found'
  });
}

// Verify user owns this interview
if (interview.createdBy !== userId && interview.createdByEmail !== req.user.email) {
  return res.status(403).json({
    success: false,
    message: 'You do not have permission to delete this interview'
  });
}

const deletedInterview = await Interview.findByIdAndDelete(interviewId);

res.json({
  success: true,
  message: 'Interview deleted successfully',
  data: deletedInterview
});
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting interview',
      error: error.message
    });
  }
};
