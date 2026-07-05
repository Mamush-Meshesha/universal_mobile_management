import app from './app.js';
import { logger } from '@ump/logger';

const PORT = process.env.PORT || 4001;

app.listen(PORT, () => {
  logger.info(`Auth Service running on port ${PORT}`);
});
