import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

import authRoutes from './src/server/routes/authRoutes';
import customerRoutes from './src/server/routes/customerRoutes';
import clientAccountRoutes from './src/server/routes/clientAccountRoutes';
import employeeRoutes from './src/server/routes/employeeRoutes';
import serviceRoutes from './src/server/routes/serviceRoutes';
import appointmentRoutes from './src/server/routes/appointmentRoutes';
import saleRoutes from './src/server/routes/saleRoutes';
import reportRoutes from './src/server/routes/reportRoutes';
import settingRoutes from './src/server/routes/settingRoutes';
import notificationRoutes from './src/server/routes/notificationRoutes';
import exportRoutes from './src/server/routes/exportRoutes';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // REST API Endpoints
  app.use('/api/auth', authRoutes);
  app.use('/api/customers', customerRoutes);
  app.use('/api/client-accounts', clientAccountRoutes);
  app.use('/api/employees', employeeRoutes);
  app.use('/api/services', serviceRoutes);
  app.use('/api/appointments', appointmentRoutes);
  app.use('/api/sales', saleRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/settings', settingRoutes);
  app.use('/api/notifications', notificationRoutes);
  app.use('/api/export', exportRoutes);

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Vite middleware in dev mode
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
    console.log(`🚀 Amina Salon Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
