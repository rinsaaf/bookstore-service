import request from 'supertest';
import app from '../src/app';

describe('Authentication Endpoints', () => {
  describe('POST /api/auth/token', () => {
    it('should generate a JWT token successfully', async () => {
      const response = await request(app).post('/api/auth/token');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message', 'Token generated successfully');
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data).toHaveProperty('expiresIn');
      expect(typeof response.body.data.token).toBe('string');
    });
  });
});
