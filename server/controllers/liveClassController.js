import LiveClass from '../models/LiveClass.js';

export const createLiveClass = async (req, res) => {
  try {
    const { title, description, subject, class: className, scheduledDate, duration, meetingLink } = req.body;

    const liveClass = new LiveClass({
      title,
      description,
      subject,
      class: className,
      scheduledDate,
      duration,
      meetingLink,
      instructor: req.user.id,
      instructorName: req.user.name,
    });

    await liveClass.save();
    res.status(201).json({ success: true, liveClass });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLiveClasses = async (req, res) => {
  try {
    const { status, subject, class: className } = req.query;
    let query = {};

    if (status) query.status = status;
    if (subject) query.subject = subject;
    if (className) query.class = className;

    const liveClasses = await LiveClass.find(query)
      .populate('instructor', 'name email')
      .sort({ scheduledDate: -1 });

    res.json({ success: true, liveClasses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLiveClassById = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id).populate('instructor', 'name email');

    if (!liveClass) {
      return res.status(404).json({ message: 'Live class not found' });
    }

    res.json({ success: true, liveClass });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const joinLiveClass = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) {
      return res.status(404).json({ message: 'Live class not found' });
    }

    const alreadyJoined = liveClass.attendees.find(
      (attendee) => attendee.userId.toString() === req.user.id
    );

    if (!alreadyJoined) {
      liveClass.attendees.push({
        userId: req.user.id,
        userName: req.user.name,
        joinedAt: new Date(),
      });
    }

    await liveClass.save();
    res.json({ success: true, message: 'Joined live class', liveClass });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const leaveLiveClass = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) {
      return res.status(404).json({ message: 'Live class not found' });
    }

    const attendee = liveClass.attendees.find(
      (attendee) => attendee.userId.toString() === req.user.id
    );

    if (attendee) {
      attendee.leftAt = new Date();
      if (attendee.joinedAt) {
        attendee.duration = Math.round(
          (attendee.leftAt - attendee.joinedAt) / 1000 / 60
        );
      }
    }

    await liveClass.save();
    res.json({ success: true, message: 'Left live class', liveClass });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLiveClass = async (req, res) => {
  try {
    const { title, description, status, recordingUrl, notes } = req.body;

    let liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) {
      return res.status(404).json({ message: 'Live class not found' });
    }

    if (liveClass.instructor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this class' });
    }

    if (title) liveClass.title = title;
    if (description) liveClass.description = description;
    if (status) liveClass.status = status;
    if (recordingUrl) liveClass.recordingUrl = recordingUrl;
    if (notes) liveClass.notes = notes;

    await liveClass.save();
    res.json({ success: true, liveClass });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLiveClass = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) {
      return res.status(404).json({ message: 'Live class not found' });
    }

    if (liveClass.instructor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this class' });
    }

    await LiveClass.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Live class deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
