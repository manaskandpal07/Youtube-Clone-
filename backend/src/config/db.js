// Connects to MongoDB
import mongoose from 'mongoose';

export default async function connectDB() {
    if (mongoose.connection.readyState === 1) return mongoose.connection;

    await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 10,
        bufferCommands: false,
    });
    console.log('MongoDB connected');
    return mongoose.connection;
}