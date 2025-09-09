// backend/config/mongodb.js
import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.error('MONGODB_URI is not set — check your .env');
    process.exit(1);
  }

  mongoose.connection.on('connected', () => console.log('Database Connected'));

  try {
    await mongoose.connect(uri, {
      // optional extra options if you want
      // useNewUrlParser: true, useUnifiedTopology: true // (not required in modern mongoose)
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

export default connectDB;