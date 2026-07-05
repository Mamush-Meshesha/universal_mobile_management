import { describe, it, expect } from '@jest/globals';
import request from 'supertest';
import app from '../app.js';

describe('API Gateway', () => {
  it('GET /health should return 200 GATEWAY OK', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.text).toBe('GATEWAY OK');
  });

  it('GET /api/auth/health should attempt proxying', async () => {
    const res = await request(app).get('/api/auth/health');
    expect(res.status).toBeGreaterThanOrEqual(500); 
  });
});
