import User from "../models/user.model.js";
import Resume from "../models/resume.model.js";
import { launch } from "puppeteer";

// ---------------- GENERATE PDF RESUME ----------------
const generateResume = async (req, res) => {
  const { htmlContent } = req.body;

  if (!htmlContent) return res.status(400).send("HTML content is required");

  const htmlWithCss = `
    <html>
      <head>
        <style>
          /* Your CSS here */
        </style>
      </head>
      <body>
        ${htmlContent}
      </body>
    </html>
  `;

  try {
    const browser = await launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      headless: true,
      timeout: 60000
    });

    const page = await browser.newPage();
    await page.setContent(htmlWithCss, { waitUntil: "networkidle0", timeout: 60000 });

    const pdfBuffer = await page.pdf({ format: "A4" });
    await browser.close();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=user-resume.pdf");
    res.send(pdfBuffer);

  } catch (error) {
    console.error("Error generating PDF:", error.message);
    res.status(500).send("Error generating PDF. Please try again later.");
  }
};

// ---------------- UPDATE USER ----------------
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { username, password } = req.body;

  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).send("User not found");

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { username, password },
      { new: true }
    ).select("-password");

    res.json(updatedUser);

  } catch (error) {
    console.error("Error updating user:", error.message);
    res.status(500).send("Error updating user. Please try again later.");
  }
};

// ---------------- GET USER ----------------
const getUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).send("User not found");

    res.json({ username: user.username, email: user.email, avatar: user.avatar });

  } catch (error) {
    console.error("Error fetching user:", error.message);
    res.status(500).send("Error fetching user. Please try again later.");
  }
};

// ---------------- FEEDBACK ----------------
const feedbacks = async (req, res) => {
  const { id } = req.query;
  const { feedback } = req.body;

  if (!id) return res.status(400).send("User ID is required");

  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).send("User not found");

    await User.findByIdAndUpdate(id, { feedback }, { new: true });
    res.json({ message: "Feedback submitted successfully" });

  } catch (error) {
    console.error("Error updating feedback:", error.message);
    res.status(500).send("Error updating feedback. Please try again later.");
  }
};

// ---------------- ADD / GET RESUME DATA ----------------
const addResumeData = async (req, res) => {
  const { id } = req.query;
  const { resumeData } = req.body;

  if (!id || !resumeData) return res.status(400).send("Missing required fields");

  try {
    const existingResume = await Resume.findOne({ userId: id });

    if (existingResume) {
      existingResume.set(resumeData);
      await existingResume.save();
      return res.json({ message: "Resume updated successfully" });
    }

    const newResume = new Resume({ ...resumeData, userId: id });
    await newResume.save();
    res.json({ message: "Resume added successfully" });

  } catch (error) {
    console.error("Error in addResumeData:", error.message);
    res.status(500).send("Internal Server Error");
  }
};

const getAllResumeData = async (req, res) => {
  const { id } = req.query;

  if (!id) return res.status(400).send("User ID is required");

  try {
    const resumeData = await Resume.find({ userId: id });
    res.json({ resumeData });

  } catch (error) {
    console.error("Error in getAllResumeData:", error.message);
    res.status(500).send("Internal Server Error");
  }
};

export default {
  generateResume,
  updateUser,
  getUser,
  feedbacks,
  addResumeData,
  getAllResumeData
};
