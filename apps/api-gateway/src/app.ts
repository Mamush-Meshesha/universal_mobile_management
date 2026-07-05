import express from 'express';
import cors from 'cors';
import { globalLimiter } from './middleware/rateLimiter.js';
import gatewayRoutes from './api/gateway.routes.js';

const app = express();

app.use(cors());
app.use(globalLimiter);

app.use('/api', gatewayRoutes);

app.get('/health', (req, res) => {
  res.status(200).send('GATEWAY OK');
});

export default app;
