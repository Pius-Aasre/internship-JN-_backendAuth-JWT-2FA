import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Controllers / Routes
import { register, login, logout } from './controllers/authController.js';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import twoFactorRoutes from './routes/twoFactorRoutes.js';

dotenv.config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// ======= Health Check =======
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is healthy' });
});

// ======= Auth Routes =======
// Example using controller functions directly
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);
app.post('/api/auth/logout', logout);

// ======= Modular Routes =======
app.use('/api/user', userRoutes);
app.use('/api/2fa', twoFactorRoutes);
app.use('/api/auth', authRoutes); // Optional if you want modular routing

// ======= Start Server ======= 
const PORT = process.env.PORT || 5000; 
 
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log('========================================');
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/health`);
      console.log('========================================');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

startServer();
