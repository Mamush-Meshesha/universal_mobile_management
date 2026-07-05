import { requireAuth, JwtPayload } from './index.js';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { jest, describe, it, expect, beforeEach } from '@jest/globals';

describe('requireAuth middleware', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let nextFunction: NextFunction = jest.fn();

  beforeEach(() => {
    mockRequest = {
      headers: {},
    };
    mockResponse = {
      status: jest.fn().mockReturnThis() as any,
      json: jest.fn() as any,
    };
    nextFunction = jest.fn() as any;
    process.env.JWT_SECRET = 'test-secret';
  });

  it('should return 401 if no authorization header is present', () => {
    const middleware = requireAuth();
    middleware(mockRequest as Request, mockResponse as Response, nextFunction);

    expect(mockResponse.status).toHaveBeenCalledWith(401);
    expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Unauthorized: No token provided' });
    expect(nextFunction).not.toHaveBeenCalled();
  });

  it('should call next() if valid token is provided', () => {
    const payload: JwtPayload = { userId: '123', organizationId: '456', role: 'ADMIN' };
    const token = jwt.sign(payload, 'test-secret');
    mockRequest.headers = { authorization: `Bearer ${token}` };

    const middleware = requireAuth();
    middleware(mockRequest as Request, mockResponse as Response, nextFunction);

    expect(nextFunction).toHaveBeenCalled();
    expect(mockRequest.user).toBeDefined();
    expect(mockRequest.user?.userId).toBe('123');
  });

  it('should return 403 if user does not have allowed role', () => {
    const payload: JwtPayload = { userId: '123', organizationId: '456', role: 'VIEWER' };
    const token = jwt.sign(payload, 'test-secret');
    mockRequest.headers = { authorization: `Bearer ${token}` };

    const middleware = requireAuth(['ADMIN']);
    middleware(mockRequest as Request, mockResponse as Response, nextFunction);

    expect(mockResponse.status).toHaveBeenCalledWith(403);
    expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Forbidden: Insufficient permissions' });
    expect(nextFunction).not.toHaveBeenCalled();
  });
});
