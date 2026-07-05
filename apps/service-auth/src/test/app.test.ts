import { jest, describe, it, expect } from '@jest/globals';
import request from 'supertest';

jest.unstable_mockModule('../lib/db.js', () => ({
  prisma: {
    user: { findUnique: jest.fn(), create: jest.fn() },
    organization: { create: jest.fn() },
    role: { findUnique: jest.fn(), create: jest.fn() },
    userOrganization: { create: jest.fn() },
    $transaction: jest.fn(),
  },
}));

const { default: app } = await import('../app.js');

describe('Auth Service App', () => {
  it('GET /health should return 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.text).toBe('OK');
  });

  it('POST /api/auth/register should return 400 for invalid input', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'invalid', password: '123' });
    expect(res.status).toBe(400);
  });
});
