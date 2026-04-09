const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    questionText: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true
    },
    answer: {
      type: String,
      trim: true,
      default: ''
    }
  },
  { _id: true }
);

const interviewSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Candidate name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    positionRole: {
      type: String,
      required: [true, 'Position/Role is required'],
      trim: true,
      minlength: [2, 'Position must be at least 2 characters long'],
      maxlength: [100, 'Position cannot exceed 100 characters']
    },
    interviewDate: {
      type: Date,
      required: [true, 'Interview date is required']
    },
    stage: {
      type: String,
      required: [true, 'Stage is required'],
      enum: {
        values: ['Initial', 'Phone Screen', 'Technical Round 1', 'Technical Round 2', 'System Design', 'HR Round', 'Final', 'Offer', 'Rejected'],
        message: 'Please select a valid interview stage'
      }
    },
    interviewedBy: {
      type: String,
      required: [true, 'Interviewed by is required'],
      trim: true,
      minlength: [2, 'Interviewer name must be at least 2 characters']
    },
    questions: [questionSchema],
    developerComments: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Comments cannot exceed 1000 characters']
    },
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
      required: false
    },
    createdBy: {
      type: String,
      trim: true,
      default: null
    },
    createdByEmail: {
      type: String,
      trim: true,
      default: null
    },
    createdByName: {
      type: String,
      trim: true,
      default: null
    },
    updatedBy: {
      type: String,
      trim: true,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Interview', interviewSchema);
