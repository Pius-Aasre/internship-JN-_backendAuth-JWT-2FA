import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    if (!process.env.DB_HOST) {
      throw new Error('DB_HOST is not defined in .env');
    }

    await mongoose.connect(process.env.DB_HOST); // no extra options needed

    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

export default connectDB;
