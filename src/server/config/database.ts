import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoMemoryServer: MongoMemoryServer | null = null;

export async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI;
    if (uri && uri.trim() !== '') {
      console.log('Connecting to external MongoDB...');
      await mongoose.connect(uri);
      console.log('Connected to external MongoDB successfully.');
    } else {
      console.log('No MONGODB_URI provided. Starting in-memory MongoDB server...');
      mongoMemoryServer = await MongoMemoryServer.create();
      const memoryUri = mongoMemoryServer.getUri();
      await mongoose.connect(memoryUri);
      console.log('Connected to In-Memory MongoDB instance successfully.');
    }
  } catch (error) {
    console.error('Error connecting to MongoDB, falling back to MemoryServer:', error);
    try {
      if (!mongoMemoryServer) {
        mongoMemoryServer = await MongoMemoryServer.create();
      }
      const memoryUri = mongoMemoryServer.getUri();
      await mongoose.connect(memoryUri);
      console.log('Fallback to In-Memory MongoDB succeeded.');
    } catch (fallbackErr) {
      console.error('Fatal database connection error:', fallbackErr);
    }
  }
}

export async function closeDB() {
  await mongoose.disconnect();
  if (mongoMemoryServer) {
    await mongoMemoryServer.stop();
  }
}
