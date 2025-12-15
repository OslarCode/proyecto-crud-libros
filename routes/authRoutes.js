import express from 'express';
import { AuthController } from '../controllers/authController.js';
import { redirectIfAuthenticated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', redirectIfAuthenticated, AuthController.register);
router.post('/login', redirectIfAuthenticated, AuthController.login);
router.post('/logout', AuthController.logout);
router.get('/me', AuthController.getCurrentUser);

export default router;