import express from "express";
import { googleLogin } from "../controllers/auth.controller.js";

const router = express.Router();

// Google OAuth route
router.post("/google-login", googleLogin);

export default router;