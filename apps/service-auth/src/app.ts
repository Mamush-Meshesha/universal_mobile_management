import express from 'express';
import cors from 'cors';
import authRoutes from './api/auth.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

export default app;
