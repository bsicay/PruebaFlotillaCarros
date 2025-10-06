const request = require('supertest');

// Mock local modules that touch DB before importing app
jest.mock('../src/keys', () => ({ database: {} }));
jest.mock('../src/database', () => ({
  query: async () => []
}));

// Keep passport strategies inert for these tests
jest.mock('../src/lib/passport', () => ({}));

const app = require('../src/index');

describe('Authentication routes', () => {
  test('GET /signin renders signin page (200)', async () => {
    const res = await request(app).get('/signin');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Iniciar Sesión');
  });

  test('GET /signup renders signup page (200)', async () => {
    const res = await request(app).get('/signup');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Registrarse');
  });

  test('POST /signin without fields redirects back to /signin', async () => {
    const res = await request(app).post('/signin').type('form').send({});
    expect([302, 303]).toContain(res.status);
    expect(res.headers.location).toBe('/signin');
  });
});


