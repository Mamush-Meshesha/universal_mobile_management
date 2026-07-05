import express from 'express';
import cors from 'cors';
import projectRoutes from './api/project.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/projects', projectRoutes);

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

export default app;
