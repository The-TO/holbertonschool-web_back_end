const assert = require('assert');
const calculateNumber = require('./0-calcul');

describe('calculateNumber', () => {
  it('adds two integers', () => {
    assert.strictEqual(calculateNumber(1, 3), 4);
  });

  it('rounds b up', () => {
    assert.strictEqual(calculateNumber(1, 3.7), 5);
  });

  it('rounds a down', () => {
    assert.strictEqual(calculateNumber(1.2, 3.7), 5);
  });

  it('rounds a up when the decimal is .5', () => {
    assert.strictEqual(calculateNumber(1.5, 3.7), 6);
  });

  it('rounds both numbers down', () => {
    assert.strictEqual(calculateNumber(1.4, 2.4), 3);
  });

  it('rounds just below .5 down', () => {
    assert.strictEqual(calculateNumber(1.499999, 2.499999), 3);
  });

  it('handles zero', () => {
    assert.strictEqual(calculateNumber(0, 0), 0);
  });

  it('rounds negative numbers', () => {
    assert.strictEqual(calculateNumber(-1.4, -1.6), -3);
  });

  it('rounds -1.5 to -1 (towards +infinity)', () => {
    assert.strictEqual(calculateNumber(-1.5, 0), -1);
  });
});
