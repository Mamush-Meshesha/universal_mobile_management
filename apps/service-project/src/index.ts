import app from './app.js';
import { logger } from '@ump/logger';
import { connectKafka } from './lib/kafka.js';

const PORT = process.env.PORT || 4002;

connectKafka().then(() => {
  app.listen(PORT, () => {
    logger.info(`Project Service running on port ${PORT}`);
  });
});
