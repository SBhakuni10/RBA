import express from "express"
import userController from '../controllers/user.controller.js';
import verifyUser from '../utils/verifyUser.js';

const router = express.Router();

router.post('/generate-resume', verifyUser, userController.generateResume);
router.put('/update/:id', verifyUser, userController.updateUser);
router.get('/get-user/:id', verifyUser, userController.getUser);
router.post('/feedback', verifyUser, userController.feedbacks);

export default router;
