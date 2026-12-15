const request = require('request');
const { expect } = require('chai');

const BASE_URL = 'http://localhost:7865';

describe('Index page', () => {
  it('returns status code 200', (done) => {
    request.get(`${BASE_URL}/`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(200);
      return done();
    });
  });

  it('returns the welcome message', (done) => {
    request.get(`${BASE_URL}/`, (error, response, body) => {
      if (error) return done(error);
      expect(body).to.equal('Welcome to the payment system');
      return done();
    });
  });
});

describe('Cart page', () => {
  it('returns status code 200 when :id is a number', (done) => {
    request.get(`${BASE_URL}/cart/12`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(200);
      return done();
    });
  });

  it('returns the payment methods message for the cart', (done) => {
    request.get(`${BASE_URL}/cart/12`, (error, response, body) => {
      if (error) return done(error);
      expect(body).to.equal('Payment methods for cart 12');
      return done();
    });
  });

  it('returns 404 when :id is a word', (done) => {
    request.get(`${BASE_URL}/cart/hello`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(404);
      return done();
    });
  });

  it('returns 404 when :id is a negative number', (done) => {
    request.get(`${BASE_URL}/cart/-5`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(404);
      return done();
    });
  });

  it('returns 404 when :id is a decimal number', (done) => {
    request.get(`${BASE_URL}/cart/1.5`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(404);
      return done();
    });
  });

  it('returns 404 when :id mixes digits and letters', (done) => {
    request.get(`${BASE_URL}/cart/12abc`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(404);
      return done();
    });
  });
});

describe('Available payments', () => {
  it('returns status code 200', (done) => {
    request.get(`${BASE_URL}/available_payments`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(200);
      return done();
    });
  });

  it('returns the payment methods object', (done) => {
    request.get(`${BASE_URL}/available_payments`, (error, response, body) => {
      if (error) return done(error);
      expect(JSON.parse(body)).to.deep.equal({
        payment_methods: {
          credit_cards: true,
          paypal: false,
        },
      });
      return done();
    });
  });
});

describe('Login', () => {
  it('returns status code 200', (done) => {
    const options = {
      url: `${BASE_URL}/login`,
      json: { userName: 'Betty' },
    };
    request.post(options, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(200);
      return done();
    });
  });

  it('welcomes the user with the userName from the body', (done) => {
    const options = {
      url: `${BASE_URL}/login`,
      json: { userName: 'Betty' },
    };
    request.post(options, (error, response, body) => {
      if (error) return done(error);
      expect(body).to.equal('Welcome Betty');
      return done();
    });
  });
});
