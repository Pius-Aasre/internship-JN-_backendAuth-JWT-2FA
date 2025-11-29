import speakeasy from 'speakeasy';
import QRCode from 'qrcode';
import User from '../models/User.js';

// Generate 2FA secret and QR code
export const setupTwoFactor = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.twoFactorEnabled) {
      return res.status(400).json({
        success: false,
        message: 'Two-factor authentication is already enabled.'
      });
    }

    // Generate secret
    const secret = speakeasy.generateSecret({
      name: `JnardLogin (${user.email})`,
      issuer: 'JnardLogin'
    });

    // Store secret temporarily
    user.twoFactorSecret = secret.base32;
    await user.save();

    // Generate QR code
    const qrCodeDataUrl = await QRCode.toDataURL(secret.otpauth_url);

    res.status(200).json({
      success: true,
      message: 'Scan the QR code with your authenticator app.',
      data: {
        secret: secret.base32,
        qrCode: qrCodeDataUrl,
        manualEntryKey: secret.base32
      }
    });
  } catch (err) {
    console.error('Setup 2FA error:', err);
    res.status(500).json({ success: false, message: 'Server error during 2FA setup' });
  }
};

// Verify and enable 2FA
export const verifyAndEnableTwoFactor = async (req, res) => {
  try {
    const userId = req.user.id;
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ success: false, message: 'Token is required' });
    }

    const user = await User.findById(userId);

    if (!user || !user.twoFactorSecret) {
      return res.status(400).json({ success: false, message: 'Setup 2FA first' });
    }

    if (user.twoFactorEnabled) {
      return res.status(400).json({ success: false, message: '2FA already enabled' });
    }

    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token,
      window: 2
    });

    if (!verified) {
      return res.status(400).json({ success: false, message: 'Invalid token' });
    }

    user.twoFactorEnabled = true;
    await user.save();

    res.status(200).json({ success: true, message: 'Two-factor authentication enabled' });
  } catch (err) {
    console.error('Verify 2FA error:', err);
    res.status(500).json({ success: false, message: 'Server error during 2FA verification' });
  }
};

// Disable 2FA
export const disableTwoFactor = async (req, res) => {
  try {
    const userId = req.user.id;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ success: false, message: 'Password required' });
    }

    const user = await User.findById(userId);

    if (!user || !user.twoFactorEnabled) {
      return res.status(400).json({ success: false, message: '2FA not enabled' });
    }

    // Verify password
    const bcrypt = await import('bcryptjs');
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Invalid password' });
    }

    user.twoFactorEnabled = false;
    user.twoFactorSecret = null;
    await user.save();

    res.status(200).json({ success: true, message: 'Two-factor authentication disabled' });
  } catch (err) {
    console.error('Disable 2FA error:', err);
    res.status(500).json({ success: false, message: 'Server error during 2FA disable' });
  }
};

// Get 2FA status
export const getTwoFactorStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      data: { twoFactorEnabled: Boolean(user.twoFactorEnabled) }
    });
  } catch (err) {
    console.error('Get 2FA status error:', err);
    res.status(500).json({ success: false, message: 'Server error while retrieving 2FA status' });
  }
};
