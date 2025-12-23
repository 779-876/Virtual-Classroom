import Assignment from '../models/Assignment.js';

export const createAssignment = async (req, res) => {
  try {
    const { title, description, subject, class: className, dueDate, instructions, aiHelpAvailable } = req.body;

    const assignment = new Assignment({
      title,
      description,
      subject,
      class: className,
      dueDate,
      instructions,
      aiHelpAvailable,
      createdBy: req.user.id,
    });

    await assignment.save();
    res.status(201).json({ success: true, assignment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssignments = async (req, res) => {
  try {
    const { subject, class: className, status } = req.query;
    let query = {};

    if (subject) query.subject = subject;
    if (className) query.class = className;

    const assignments = await Assignment.find(query).populate('createdBy', 'name email');
    res.json({ success: true, assignments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id).populate('createdBy', 'name email');

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    res.json({ success: true, assignment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const submitAssignment = async (req, res) => {
  try {
    const { studentName, fileUrl } = req.body;

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    const existingSubmission = assignment.submissions.find(
      (sub) => sub.studentId.toString() === req.user.id
    );

    if (existingSubmission) {
      existingSubmission.submittedAt = new Date();
      existingSubmission.fileUrl = fileUrl;
      existingSubmission.status = 'submitted';
    } else {
      assignment.submissions.push({
        studentId: req.user.id,
        studentName,
        submittedAt: new Date(),
        fileUrl,
        status: 'submitted',
      });
    }

    await assignment.save();
    res.json({ success: true, message: 'Assignment submitted successfully', assignment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const gradeAssignment = async (req, res) => {
  try {
    const { studentId, grade, feedback } = req.body;

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    const submission = assignment.submissions.find(
      (sub) => sub.studentId.toString() === studentId
    );

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    submission.grade = grade;
    submission.feedback = feedback;
    submission.status = 'graded';

    await assignment.save();
    res.json({ success: true, message: 'Assignment graded', assignment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAssignment = async (req, res) => {
  try {
    const { title, description, dueDate, instructions } = req.body;

    let assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    if (assignment.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this assignment' });
    }

    if (title) assignment.title = title;
    if (description) assignment.description = description;
    if (dueDate) assignment.dueDate = dueDate;
    if (instructions) assignment.instructions = instructions;

    await assignment.save();
    res.json({ success: true, assignment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    if (assignment.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this assignment' });
    }

    await Assignment.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Assignment deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
