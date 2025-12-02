import Resume from "../models/resume.model.js";
import * as pdfParse from "pdf-parse"; // ✅ Correct ESM import
import mammoth from "mammoth";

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

// Resume Analyzer
const analyzeResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Resume file is required" });

    const buffer = req.file.buffer;
    let text = "";

    // Parse PDF
    if (req.file.mimetype === "application/pdf") {
      const data = await pdfParse(buffer); // ✅ Correct usage
      text = data.text;
    }
    // Parse DOCX
    else if (
      req.file.mimetype ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({ buffer });
      text = result.value;
    } else {
      return res.status(400).json({ message: "Unsupported file type" });
    }

    // Basic analysis logic
    const skillsList = ["JavaScript", "React", "Node", "MongoDB", "Python", "Java"];
    const skillsFound = skillsList.filter(skill => text.includes(skill));
    const experienceMatches = text.match(/(\d+)\s+years?/gi) || [];
    const experienceYears = experienceMatches.reduce((sum, val) => sum + parseInt(val), 0);
    const score = skillsFound.length * 10 + experienceYears * 5;

    // Save analyzed resume (optional)
    const analyzedResume = new Resume({
      userId: req.user._id,
      content: text,
      skills: skillsFound,
      experience: experienceYears,
      score
    });
    await analyzedResume.save();

    return res.status(200).json({
      message: "Resume analyzed successfully",
      skills: skillsFound,
      experience: experienceYears,
      score,
      recommendations: "Add more relevant skills if needed."
    });

  } catch (error) {
    console.error("Error in analyzeResume:", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default { addResumeData, getAllResumeData, analyzeResume };
