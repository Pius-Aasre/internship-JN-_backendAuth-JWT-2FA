// controllers/userController.js
import User from '../models/User.js'; // MongoDB User model

// Get user profile (protected route)
export const getProfile = async (req, res) => {
  try {
    // User ID from auth middleware
    const userId = req.user.id;

    // Fetch user from MongoDB
    const user = await User.findById(userId).select('username email createdAt');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error('Get profile error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving profile'
    });
  }
};
