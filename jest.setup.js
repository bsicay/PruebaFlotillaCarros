// Minimal mocks for middlewares that require external services

jest.mock('express-mysql-session', () => {
  return class MySQLStore {
    constructor() {}
  };
});

jest.mock('connect-flash', () => {
  return () => (req, _res, next) => {
    req.flash = () => {};
    next();
  };
});


