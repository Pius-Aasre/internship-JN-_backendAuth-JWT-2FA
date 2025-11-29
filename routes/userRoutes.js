import express from 'express';
import authMiddleware from '../middleware/auth.js';
import { getProfile } from '../controllers/userController.js';

const router = express.Router();

/**
 * ===============================
 * USER ROUTES (Option 1: Grouped)
 * Base URL: /api/user
 * ===============================
 */

/**
 * @route   GET /api/user/profile
 * @desc    Get logged-in user's profile
 * @access  Private
 */
router.get('/profile', authMiddleware, getProfile);

export default router;
