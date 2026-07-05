import { Kafka, Partitioners } from 'kafkajs';
import { logger } from '@ump/logger';

const kafka = new Kafka({
  clientId: 'service-project',
  brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
});

export const producer = kafka.producer({
  createPartitioner: Partitioners.DefaultPartitioner
});

export const connectKafka = async () => {
  try {
    await producer.connect();
    logger.info('Kafka Producer connected in service-project');
  } catch (error) {
    logger.error({ error }, 'Failed to connect Kafka Producer');
  }
};
