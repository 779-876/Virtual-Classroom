import User from '../models/User.js';

export const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json({ success: true, students });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateStudentProfile = async (req, res) => {
  try {
    const { name, phone, bio, avatar } = req.body;

    const student = await User.findById(req.user.id);
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (name) student.name = name;
    if (phone) student.phone = phone;
    if (bio) student.bio = bio;
    if (avatar) student.avatar = avatar;

    await student.save();
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEnrolledClasses = async (req, res) => {
  try {
    // This would typically query enrollment data
    // For now, returning a success response
    res.json({ success: true, classes: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
