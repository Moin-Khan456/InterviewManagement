const Interview = require('../models/interview.js');

exports.getAllInterviews = async (req, res) => {
  try {
    const { page = 1, limit = 5, search = '' } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, parseInt(limit) || 5);

    let query = {};
    if (search && search.trim()) {
      const searchLower = search.toLowerCase();
      query = {
        $or: [
          { name: { $regex: searchLower, $options: 'i' } },
          { positionRole: { $regex: searchLower, $options: 'i' } },
          { interviewedBy: { $regex: searchLower, $options: 'i' } },
          { stage: { $regex: searchLower, $options: 'i' } },
          { developerComments: { $regex: searchLower, $options: 'i' } }
        ]
      };
    }

    const totalItems = await Interview.countDocuments(query);
    const totalPages = Math.ceil(totalItems / limitNum);
    const startIndex = (pageNum - 1) * limitNum;

    const interviews = await Interview.find(query)
      .sort({ interviewDate: -1 })
      .skip(startIndex)
      .limit(limitNum);

    res.json({
      success: true,
      data: interviews,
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
      message: 'Error fetching interviews',
      error: error.message
    });
  }
};

exports.getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found'
      });
    }
    res.json({ success: true, data: interview });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching interview',
      error: error.message
    });
  }
};

exports.createInterview = async (req, res) => {
  try {
    const { name, positionRole, interviewDate, stage, interviewedBy, questions, developerComments } = req.body;

    if (!name || !positionRole || !interviewDate || !stage || !interviewedBy) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    const interview = new Interview({
      name,
      positionRole,
      interviewDate: new Date(interviewDate),
      stage,
      interviewedBy,
      questions: questions || [],
      developerComments: developerComments || ''
    });

    await interview.save();
    res.status(201).json({ success: true, data: interview });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating interview',
      error: error.message
    });
  }
};

exports.updateInterview = async (req, res) => {
  try {
    const { name, positionRole, interviewDate, stage, interviewedBy, questions, developerComments } = req.body;

    if (!name || !positionRole || !interviewDate || !stage || !interviewedBy) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    const interview = await Interview.findByIdAndUpdate(
      req.params.id,
      {
        name,
        positionRole,
        interviewDate: new Date(interviewDate),
        stage,
        interviewedBy,
        questions: questions || [],
        developerComments: developerComments || ''
      },
      { new: true, runValidators: true }
    );

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found'
      });
    }

    res.json({ success: true, data: interview });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating interview',
      error: error.message
    });
  }
};

exports.deleteInterview = async (req, res) => {
  try {
    const interview = await Interview.findByIdAndDelete(req.params.id);

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found'
      });
    }

    res.json({
      success: true,
      message: 'Interview deleted successfully',
      data: interview
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting interview',
      error: error.message
    });
  }
};

exports.bulkDeleteInterviews = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid IDs array'
      });
    }

    const result = await Interview.deleteMany({
      _id: { $in: ids }
    });

    res.json({
      success: true,
      message: `${result.deletedCount} interview(s) deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting interviews',
      error: error.message
    });
  }
};
