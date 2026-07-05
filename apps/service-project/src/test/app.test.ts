import { jest, describe, it, expect } from '@jest/globals';
import request from 'supertest';

jest.unstable_mockModule('../lib/db.js', () => ({
  prisma: {
    project: { create: jest.fn(), update: jest.fn() },
    environmentVariable: { create: jest.fn() },
  },
}));

jest.unstable_mockModule('../lib/kafka.js', () => ({
  producer: { send: jest.fn(), connect: jest.fn() },
  connectKafka: jest.fn(),
}));

jest.unstable_mockModule('@ump/auth-middleware', () => ({
  requireAuth: () => (req: any, res: any, next: any) => {
    req.user = { userId: '123' };
    next();
  },
}));

const { default: app } = await import('../app.js');

describe('Project Service App', () => {
  it('GET /health should return 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.text).toBe('OK');
  });

  it('POST /api/projects should return 400 for invalid input', async () => {
    const res = await request(app)
      .post('/api/projects')
      .send({ name: 'A' }); 
    expect(res.status).toBe(400);
  });
  
  it('POST /api/projects/:id/env should return 400 for invalid env values', async () => {
    const res = await request(app)
      .post('/api/projects/123/env')
      .send({ key: '' }); 
    expect(res.status).toBe(400);
  });
});
