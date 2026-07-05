import { createProxyMiddleware } from 'http-proxy-middleware';

export const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4001';
export const PROJECT_SERVICE_URL = process.env.PROJECT_SERVICE_URL || 'http://localhost:4002';
export const BUILD_SERVICE_URL = process.env.BUILD_SERVICE_URL || 'http://localhost:4003';

export const authProxy = createProxyMiddleware({ target: AUTH_SERVICE_URL, changeOrigin: true });
export const projectProxy = createProxyMiddleware({ target: PROJECT_SERVICE_URL, changeOrigin: true });
export const buildProxy = createProxyMiddleware({ target: BUILD_SERVICE_URL, changeOrigin: true });
