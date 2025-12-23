import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    studentName: String,
    subject: {
      type: String,
      required: true,
    },
    class: {
      type: String,
      required: true,
    },
    materialsCompleted: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Material',
      default: [],
    },
    assignmentsSubmitted: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Assignment',
      default: [],
    },
    assessmentScores: {
      type: [
        {
          assessmentId: mongoose.Schema.Types.ObjectId,
          title: String,
          score: Number,
          totalScore: Number,
          percentage: Number,
          attemptedAt: Date,
        },
      ],
      default: [],
    },
    averageScore: {
      type: Number,
      default: 0,
    },
    attendancePercentage: {
      type: Number,
      default: 0,
    },
    strengths: {
      type: [String],
      default: [],
    },
    weakAreas: {
      type: [String],
      default: [],
    },
    recommendations: {
      type: [String],
      default: [],
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Progress', progressSchema);
