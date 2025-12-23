import Attendance from '../models/Attendance.js';

export const markAttendance = async (req, res) => {
  try {
    const { studentId, studentName, class: className, subject, status, checkInTime, checkOutTime, remarks } = req.body;

    const attendance = new Attendance({
      student: studentId,
      studentName,
      class: className,
      subject,
      date: new Date(),
      status,
      checkInTime,
      checkOutTime,
      remarks,
      markedBy: req.user.id,
    });

    await attendance.save();
    res.status(201).json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const { studentId, class: className, subject, startDate, endDate } = req.query;
    let query = {};

    if (studentId) query.student = studentId;
    if (className) query.class = className;
    if (subject) query.subject = subject;

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const attendance = await Attendance.find(query)
      .populate('student', 'name email')
      .populate('markedBy', 'name email')
      .sort({ date: -1 });

    res.json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendanceByDate = async (req, res) => {
  try {
    const { date, class: className } = req.query;

    let query = {
      date: {
        $gte: new Date(date).setHours(0, 0, 0, 0),
        $lte: new Date(date).setHours(23, 59, 59, 999),
      },
    };

    if (className) query.class = className;

    const attendance = await Attendance.find(query)
      .populate('student', 'name email')
      .populate('markedBy', 'name email');

    res.json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAttendance = async (req, res) => {
  try {
    const { status, checkInTime, checkOutTime, remarks } = req.body;

    const attendance = await Attendance.findById(req.params.id);
    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }

    if (status) attendance.status = status;
    if (checkInTime) attendance.checkInTime = checkInTime;
    if (checkOutTime) attendance.checkOutTime = checkOutTime;
    if (remarks) attendance.remarks = remarks;

    await attendance.save();
    res.json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendanceStats = async (req, res) => {
  try {
    const { studentId, class: className } = req.query;

    let query = {};
    if (studentId) query.student = studentId;
    if (className) query.class = className;

    const totalRecords = await Attendance.countDocuments(query);

    const presentCount = await Attendance.countDocuments({ ...query, status: 'present' });
    const absentCount = await Attendance.countDocuments({ ...query, status: 'absent' });
    const lateCount = await Attendance.countDocuments({ ...query, status: 'late' });

    const percentage = totalRecords > 0 ? ((presentCount / totalRecords) * 100).toFixed(2) : 0;

    res.json({
      success: true,
      stats: {
        totalRecords,
        present: presentCount,
        absent: absentCount,
        late: lateCount,
        attendancePercentage: percentage,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
