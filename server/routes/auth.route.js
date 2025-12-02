import express from 'express';
import { googleSignIn } from '../controllers/auth.controller.js';

const router = express.Router();

// Google Sign-In Only
router.post('/google-sign-in', googleSignIn);

export default router;
