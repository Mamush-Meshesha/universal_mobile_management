import app from './app.js';
import { logger } from '@ump/logger';

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  logger.info(`API Gateway running on port ${PORT}`);
});
