import express from "express";
import resumeController from '../controllers/resume.controller.js';
import verifyUser from '../utils/verifyUser.js';

const router = express.Router();

// Builder routes
router.post('/resume-data', verifyUser, resumeController.addResumeData);
router.get('/get-all-resume-data', verifyUser, resumeController.getAllResumeData);

export default router;
