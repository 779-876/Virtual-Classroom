import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
    },
    description: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    class: {
      type: String,
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dueDate: {
      type: Date,
      required: [true, 'Please provide a due date'],
    },
    instructions: {
      type: String,
      default: '',
    },
    aiHelpAvailable: {
      type: Boolean,
      default: true,
    },
    submissions: {
      type: [
        {
          studentId: mongoose.Schema.Types.ObjectId,
          studentName: String,
          submittedAt: Date,
          fileUrl: String,
          grade: Number,
          feedback: String,
          status: {
            type: String,
            enum: ['pending', 'submitted', 'graded'],
            default: 'pending',
          },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model('Assignment', assignmentSchema);
