import Resume from "../models/resume.model.js";

// Add or update resume data
const addResumeData = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { resumeData } = req.body;
    const { id } = req.query;

    // Find existing resume by userId
    const existingResume = await Resume.findOne({ userId: id });

    if (existingResume) {
      existingResume.set(resumeData);
      await existingResume.save();
      return res.status(200).json({ message: "Resume data updated successfully!" });
    }

    // Create new resume
    const newResume = new Resume({
      ...resumeData,
      userId: id
    });

    await newResume.save();
    return res.status(200).json({ message: "Resume data added successfully!" });
  } catch (error) {
    console.error("Error in addResumeData:", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

// Get all resume data for a user
const getAllResumeData = async (req, res) => {
  try {
    const { id } = req.query;
    if (!id) return res.status(400).json({ message: "Missing required fields" });

    const resumeData = await Resume.find({ userId: id });
    return res.status(200).json({ resumeData });
  } catch (error) {
    console.error("Error in getAllResumeData:", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default { addResumeData, getAllResumeData };
