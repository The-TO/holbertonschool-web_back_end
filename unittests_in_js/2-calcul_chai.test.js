const assert = require('assert');
const calculateNumber = require('./1-calcul');

describe('calculateNumber', () => {
  describe('type SUM', () => {
    it('adds two rounded numbers', () => {
      assert.strictEqual(calculateNumber('SUM', 1.4, 4.5), 6);
    });

    it('adds two integers', () => {
      assert.strictEqual(calculateNumber('SUM', 1, 3), 4);
    });

    it('adds negative numbers', () => {
      assert.strictEqual(calculateNumber('SUM', -1.4, -4.6), -6);
    });
  });

  describe('type SUBTRACT', () => {
    it('subtracts b from a after rounding', () => {
      assert.strictEqual(calculateNumber('SUBTRACT', 1.4, 4.5), -4);
    });

    it('returns a positive result when a > b', () => {
      assert.strictEqual(calculateNumber('SUBTRACT', 4.5, 1.4), 4);
    });

    it('returns 0 when both round to the same number', () => {
      assert.strictEqual(calculateNumber('SUBTRACT', 1.4, 1.2), 0);
    });
  });

  describe('type DIVIDE', () => {
    it('divides a by b after rounding', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 4.5), 0.2);
    });

    it('returns a negative result with a negative number', () => {
      assert.strictEqual(calculateNumber('DIVIDE', -1.4, 4.5), -0.2);
    });

    it('returns Error when b is 0', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 0), 'Error');
    });

    it('returns Error when b rounds to 0', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, 0.2), 'Error');
    });

    it('returns Error when b rounds to -0', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 1.4, -0.2), 'Error');
    });

    it('returns 0 when a rounds to 0', () => {
      assert.strictEqual(calculateNumber('DIVIDE', 0.2, 4.5), 0);
    });
  });

  describe('unknown type', () => {
    it('throws a TypeError', () => {
      assert.throws(() => calculateNumber('MULTIPLY', 1, 2), TypeError);
    });
  });
});
