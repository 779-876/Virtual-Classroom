import Material from '../models/Material.js';

export const createMaterial = async (req, res) => {
  try {
    const { title, description, subject, class: className, fileUrl, fileType, tags } = req.body;

    const material = new Material({
      title,
      description,
      subject,
      class: className,
      fileUrl,
      fileType,
      uploadedBy: req.user.id,
      tags,
    });

    await material.save();
    res.status(201).json({ success: true, material });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMaterials = async (req, res) => {
  try {
    const { subject, class: className } = req.query;
    let query = {};

    if (subject) query.subject = subject;
    if (className) query.class = className;

    const materials = await Material.find(query).populate('uploadedBy', 'name email');
    res.json({ success: true, materials });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMaterialById = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id)
      .populate('uploadedBy', 'name email')
      .populate('quizzes')
      .populate('flashcards');

    if (!material) {
      return res.status(404).json({ message: 'Material not found' });
    }

    res.json({ success: true, material });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMaterial = async (req, res) => {
  try {
    const { title, description, aiSummary, chapters } = req.body;

    let material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ message: 'Material not found' });
    }

    if (material.uploadedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this material' });
    }

    if (title) material.title = title;
    if (description) material.description = description;
    if (aiSummary) material.aiSummary = aiSummary;
    if (chapters) material.chapters = chapters;

    await material.save();
    res.json({ success: true, material });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ message: 'Material not found' });
    }

    if (material.uploadedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this material' });
    }

    await Material.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Material deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
