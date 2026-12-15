const sinon = require('sinon');
const { expect } = require('chai');
const Utils = require('./utils');
const sendPaymentRequestToApi = require('./3-payment');

describe('sendPaymentRequestToApi', () => {
  it('uses Utils.calculateNumber to compute the total', () => {
    const spy = sinon.spy(Utils, 'calculateNumber');

    sendPaymentRequestToApi(100, 20);

    // On restaure tout de suite : le spy garde quand même la trace des appels
    spy.restore();

    expect(spy.calledOnce).to.be.true;
    expect(spy.calledWith('SUM', 100, 20)).to.be.true;
    expect(spy.returnValues[0]).to.equal(Utils.calculateNumber('SUM', 100, 20));
  });
});
