import User from '../models/User.js';

export const getTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' }).select('-password');
    res.json({ success: true, teachers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTeacherById = async (req, res) => {
  try {
    const teacher = await User.findById(req.params.id).select('-password');
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(404).json({ message: 'Teacher not found' });
    }
    res.json({ success: true, teacher });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTeacherProfile = async (req, res) => {
  try {
    const { name, phone, bio, avatar, qualifications, department, subjects } = req.body;

    const teacher = await User.findById(req.user.id);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    if (name) teacher.name = name;
    if (phone) teacher.phone = phone;
    if (bio) teacher.bio = bio;
    if (avatar) teacher.avatar = avatar;
    if (qualifications) teacher.qualifications = qualifications;
    if (department) teacher.department = department;
    if (subjects) teacher.subjects = subjects;

    await teacher.save();
    res.json({ success: true, teacher });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTeacherClasses = async (req, res) => {
  try {
    // This would typically query class data
    // For now, returning a success response
    res.json({ success: true, classes: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
