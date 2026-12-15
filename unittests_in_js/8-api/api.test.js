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

  it('returns an HTML content type', (done) => {
    request.get(`${BASE_URL}/`, (error, response) => {
      if (error) return done(error);
      expect(response.headers['content-type']).to.include('text/html');
      return done();
    });
  });

  it('returns 404 for an unknown route', (done) => {
    request.get(`${BASE_URL}/unknown`, (error, response) => {
      if (error) return done(error);
      expect(response.statusCode).to.equal(404);
      return done();
    });
  });
});
