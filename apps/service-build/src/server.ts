import app from './app.js';
import { logger } from '@ump/logger';

const PORT = process.env.PORT || 4003;

app.listen(PORT, () => {
  logger.info(`Build Service running on port ${PORT}`);
});
