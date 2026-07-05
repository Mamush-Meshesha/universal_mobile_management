import { Kafka } from 'kafkajs';
import { spawnBuildContainer } from '../service/build.service.js';

export const kafka = new Kafka({
  clientId: 'service-build',
  brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
});

export const consumer = kafka.consumer({ groupId: 'build-cluster' });

export const initKafka = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'project.build.requested', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      if (!message.value) return;
      const payload = JSON.parse(message.value.toString());
      console.log(`[Kafka] Received ${topic} event:`, payload);
      
      if (payload.projectId && payload.repoUrl) {
        await spawnBuildContainer(payload.projectId, payload.repoUrl);
      }
    },
  });
};
