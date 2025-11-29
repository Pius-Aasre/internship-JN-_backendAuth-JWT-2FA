import express from 'express';
import {
  setupTwoFactor,
  verifyAndEnableTwoFactor,
  disableTwoFactor,
  getTwoFactorStatus
} from '../controllers/twoFactorController.js';
import authMiddleware from '../middleware/auth.js';
import { twoFactorTokenValidation, validate } from '../middleware/validation.js';

const router = express.Router();

// @route   POST /api/2fa/setup
// @desc    Generate 2FA secret and QR code
// @access  Private (requires authentication)
router.post('/setup', authMiddleware, setupTwoFactor);

// @route   POST /api/2fa/verify
// @desc    Verify 2FA token and enable 2FA
// @access  Private (requires authentication)
router.post('/verify', authMiddleware, twoFactorTokenValidation, validate, verifyAndEnableTwoFactor);

// @route   POST /api/2fa/disable
// @desc    Disable 2FA
// @access  Private (requires authentication)
router.post('/disable', authMiddleware, disableTwoFactor);

// @route   GET /api/2fa/status
// @desc    Get 2FA status for current user
// @access  Private (requires authentication)
router.get('/status', authMiddleware, getTwoFactorStatus);

export default router;
