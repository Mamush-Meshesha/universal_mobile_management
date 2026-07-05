import express from 'express';
import { logger } from '@ump/logger';
import buildRoutes from './api/build.routes.js';
import { initKafka } from './lib/kafka.js';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.status(200).send('OK'));

app.use('/api/builds', buildRoutes);

initKafka().catch(err => logger.error('Kafka failed to start', err));

export default app;
