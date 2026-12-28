import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

import { connectDB } from './src/server/config/database.js';
import { seedDatabaseIfNeeded } from './src/server/seed/seed.js';

import authRoutes from './src/server/routes/authRoutes.js';
import studentRoutes from './src/server/routes/studentRoutes.js';
import attendanceRoutes from './src/server/routes/attendanceRoutes.js';
import resultRoutes from './src/server/routes/resultRoutes.js';
import dashboardRoutes from './src/server/routes/dashboardRoutes.js';
import academicRoutes from './src/server/routes/academicRoutes.js';
import systemRoutes from './src/server/routes/systemRoutes.js';
import { errorMiddleware } from './src/server/middleware/errorMiddleware.js';

dotenv.config();



async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || '3000', 10);

  // Database Connection & Seed
  await connectDB();
  await seedDatabaseIfNeeded();

  // Security & Middleware
  app.use(
    cors({
      origin: true,
      credentials: true,
    })
  );
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Static uploads directory
  const uploadsPath = path.join(process.cwd(), 'public', 'uploads');
  app.use('/uploads', express.static(uploadsPath));

  // Health check API
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // REST API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/students', studentRoutes);
  app.use('/api/attendance', attendanceRoutes);
  app.use('/api/results', resultRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api', academicRoutes);
  app.use('/api', systemRoutes);

  // Centralized Error Handling
  app.use(errorMiddleware);

  // Vite Middleware / Static Production Assets
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
