import Progress from '../models/Progress.js';

export const getStudentProgress = async (req, res) => {
  try {
    const { studentId } = req.query;

    const query = studentId ? { student: studentId } : { student: req.user.id };

    const progress = await Progress.find(query)
      .populate('student', 'name email')
      .populate('materialsCompleted')
      .populate('assignmentsSubmitted')
      .populate('assessmentScores.assessmentId');

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProgressById = async (req, res) => {
  try {
    const progress = await Progress.findById(req.params.id)
      .populate('student', 'name email')
      .populate('materialsCompleted')
      .populate('assignmentsSubmitted');

    if (!progress) {
      return res.status(404).json({ message: 'Progress record not found' });
    }

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProgress = async (req, res) => {
  try {
    const { studentId, studentName, subject, class: className } = req.body;

    const existingProgress = await Progress.findOne({
      student: studentId,
      subject,
      class: className,
    });

    if (existingProgress) {
      return res.status(400).json({ message: 'Progress record already exists' });
    }

    const progress = new Progress({
      student: studentId,
      studentName,
      subject,
      class: className,
    });

    await progress.save();
    res.status(201).json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProgress = async (req, res) => {
  try {
    const { materialsCompleted, assignmentsSubmitted, assessmentScores, strengths, weakAreas, recommendations } = req.body;

    let progress = await Progress.findById(req.params.id);
    if (!progress) {
      return res.status(404).json({ message: 'Progress record not found' });
    }

    if (materialsCompleted) progress.materialsCompleted = materialsCompleted;
    if (assignmentsSubmitted) progress.assignmentsSubmitted = assignmentsSubmitted;
    if (assessmentScores) progress.assessmentScores = assessmentScores;
    if (strengths) progress.strengths = strengths;
    if (weakAreas) progress.weakAreas = weakAreas;
    if (recommendations) progress.recommendations = recommendations;

    // Calculate average score
    if (assessmentScores && assessmentScores.length > 0) {
      const avgScore = assessmentScores.reduce((sum, score) => sum + score.percentage, 0) / assessmentScores.length;
      progress.averageScore = Math.round(avgScore);
    }

    progress.lastUpdated = new Date();
    await progress.save();
    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addAssessmentScore = async (req, res) => {
  try {
    const { assessmentId, title, score, totalScore } = req.body;

    let progress = await Progress.findById(req.params.id);
    if (!progress) {
      return res.status(404).json({ message: 'Progress record not found' });
    }

    const percentage = (score / totalScore) * 100;

    progress.assessmentScores.push({
      assessmentId,
      title,
      score,
      totalScore,
      percentage: Math.round(percentage),
      attemptedAt: new Date(),
    });

    // Update average score
    const avgScore =
      progress.assessmentScores.reduce((sum, score) => sum + score.percentage, 0) / progress.assessmentScores.length;
    progress.averageScore = Math.round(avgScore);

    progress.lastUpdated = new Date();
    await progress.save();
    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markMaterialComplete = async (req, res) => {
  try {
    const { materialId } = req.body;

    let progress = await Progress.findById(req.params.id);
    if (!progress) {
      return res.status(404).json({ message: 'Progress record not found' });
    }

    if (!progress.materialsCompleted.includes(materialId)) {
      progress.materialsCompleted.push(materialId);
    }

    progress.lastUpdated = new Date();
    await progress.save();
    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
