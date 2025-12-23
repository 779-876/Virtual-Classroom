import mongoose from 'mongoose';

const liveClassSchema = new mongoose.Schema(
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
      required: true,
    },
    class: {
      type: String,
      required: true,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    instructorName: String,
    scheduledDate: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number,
      default: 60,
    },
    meetingLink: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ['scheduled', 'live', 'completed'],
      default: 'scheduled',
    },
    attendees: {
      type: [
        {
          userId: mongoose.Schema.Types.ObjectId,
          userName: String,
          joinedAt: Date,
          leftAt: Date,
          duration: Number,
        },
      ],
      default: [],
    },
    recordingUrl: {
      type: String,
      default: null,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export default mongoose.model('LiveClass', liveClassSchema);
