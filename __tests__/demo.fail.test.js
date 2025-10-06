const request = require('supertest');

// Mocks mínimos para aislar infraestructura
jest.mock('../src/keys', () => ({ database: {} }));
jest.mock('../src/database', () => ({ query: async () => [] }));
jest.mock('../src/lib/passport', () => ({}));

const app = require('../src/index');

// DEMO: test intencionalmente fallido (inicialmente saltado)
// Para la demo, eliminar `.skip` y corre `npm test` para ver el fallo.
describe('Demo de fallo controlado', () => {
  test.skip('GET /signin debería contener el texto "Entrar" (fallará)', async () => {
    const res = await request(app).get('/signin');
    expect(res.status).toBe(200);
    // La vista actual contiene "Iniciar Sesión", por lo que esta aserción fallará
    expect(res.text).toContain('Entrar');
  });
});


