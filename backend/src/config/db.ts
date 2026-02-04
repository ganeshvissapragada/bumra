/**
 * MongoDB Database Configuration
 * Handles connection to MongoDB using Mongoose
 */

import mongoose from 'mongoose';

/**
 * Connect to MongoDB database
 * Uses the MONGODB_URI from environment variables
 */
export const connectDB = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/onlinecompiler';

        const conn = await mongoose.connect(mongoURI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error);
        process.exit(1);
    }
};

/**
 * Disconnect from MongoDB
 * Used for graceful shutdown
 */
export const disconnectDB = async (): Promise<void> => {
    try {
        await mongoose.disconnect();
        console.log('🔌 MongoDB Disconnected');
    } catch (error) {
        console.error('Error disconnecting from MongoDB:', error);
    }
};
