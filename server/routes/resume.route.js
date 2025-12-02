import express from "express";
import resumeController from '../controllers/resume.controller.js';
import verifyUser from '../utils/verifyUser.js';
import multer from 'multer';

const router = express.Router();

// Multer memory storage for file upload
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Builder routes
router.post('/resume-data', verifyUser, resumeController.addResumeData);
router.get('/get-all-resume-data', verifyUser, resumeController.getAllResumeData);

// ✅ Analyzer route
router.post('/analyze', verifyUser, upload.single('resume'), resumeController.analyzeResume);

export default router;
