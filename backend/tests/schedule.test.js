const request = require('supertest');
const app = require('../server');

describe('Schedule API', () => {
  it('should return 400 if missing fields', async () => {
    const response = await request(app)
      .post('/api/schedule/generate')
      .send({});
    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
});
