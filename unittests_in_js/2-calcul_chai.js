const { expect } = require('chai');
const calculateNumber = require('./2-calcul_chai');

describe('calculateNumber', () => {
  describe('type SUM', () => {
    it('adds two rounded numbers', () => {
      expect(calculateNumber('SUM', 1.4, 4.5)).to.equal(6);
    });

    it('adds two integers', () => {
      expect(calculateNumber('SUM', 1, 3)).to.equal(4);
    });

    it('adds negative numbers', () => {
      expect(calculateNumber('SUM', -1.4, -4.6)).to.equal(-6);
    });
  });

  describe('type SUBTRACT', () => {
    it('subtracts b from a after rounding', () => {
      expect(calculateNumber('SUBTRACT', 1.4, 4.5)).to.equal(-4);
    });

    it('returns a positive result when a > b', () => {
      expect(calculateNumber('SUBTRACT', 4.5, 1.4)).to.equal(4);
    });

    it('returns 0 when both round to the same number', () => {
      expect(calculateNumber('SUBTRACT', 1.4, 1.2)).to.equal(0);
    });
  });

  describe('type DIVIDE', () => {
    it('divides a by b after rounding', () => {
      expect(calculateNumber('DIVIDE', 1.4, 4.5)).to.equal(0.2);
    });

    it('returns a negative result with a negative number', () => {
      expect(calculateNumber('DIVIDE', -1.4, 4.5)).to.equal(-0.2);
    });

    it('returns Error when b is 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0)).to.equal('Error');
    });

    it('returns Error when b rounds to 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0.2)).to.equal('Error');
    });

    it('returns Error when b rounds to -0', () => {
      expect(calculateNumber('DIVIDE', 1.4, -0.2)).to.equal('Error');
    });

    it('returns 0 when a rounds to 0', () => {
      expect(calculateNumber('DIVIDE', 0.2, 4.5)).to.equal(0);
    });
  });

  describe('unknown type', () => {
    it('throws a TypeError', () => {
      expect(() => calculateNumber('MULTIPLY', 1, 2)).to.throw(TypeError);
    });
  });
});
