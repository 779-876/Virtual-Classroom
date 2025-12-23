import mongoose from 'mongoose';

const materialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
    },
    description: {
      type: String,
      default: '',
    },
    subject: {
      type: String,
      required: [true, 'Please provide a subject'],
    },
    fileUrl: {
      type: String,
      required: [true, 'Please provide a file URL'],
    },
    fileType: {
      type: String,
      enum: ['pdf', 'ppt', 'pptx', 'doc', 'docx', 'video'],
      required: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    class: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    aiSummary: {
      type: String,
      default: null,
    },
    chapters: {
      type: [
        {
          title: String,
          startPage: Number,
          summary: String,
        },
      ],
      default: [],
    },
    quizzes: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Quiz',
      default: [],
    },
    flashcards: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Flashcard',
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model('Material', materialSchema);
