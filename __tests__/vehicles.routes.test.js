const request = require('supertest');

// Default mocks to avoid real DB/session
jest.mock('../src/keys', () => ({ database: {} }));
jest.mock('../src/database', () => ({
  query: async (sql, params) => {
    if (/SELECT \*/.test(sql)) {
      return [];
    }
    return { insertId: 1 };
  }
}));
jest.mock('../src/lib/passport', () => ({}));

describe('Vehicles routes', () => {
  describe('when user is not authenticated', () => {
    const app = require('../src/index');

    test('GET /vehicles redirects to /signin', async () => {
      const res = await request(app).get('/vehicles');
      expect([302, 303]).toContain(res.status);
      expect(res.headers.location).toBe('/signin');
    });
  });

  describe('when user is authenticated (mock isLoggedIn)', () => {
    beforeAll(() => {
      jest.resetModules();
      jest.doMock('../src/lib/auth', () => ({
        isLoggedIn: (req, _res, next) => {
          req.user = { id: 1 };
          // Emulate passport
          req.isAuthenticated = () => true;
          next();
        },
        isNotLoggedIn: (_req, _res, next) => next()
      }));
    });

    test('POST /vehicles/add inserts and redirects to /vehicles', async () => {
      const app = require('../src/index');
      const res = await request(app)
        .post('/vehicles/add')
        .type('form')
        .send({ marca: 'Toyota', modelo: 'Corolla', anio: '2020', placas: 'ABC123', estado: 'Nuevo' });
      expect([302, 303]).toContain(res.status);
      expect(res.headers.location).toBe('/vehicles');
    });
  });
});


