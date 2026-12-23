import assert from 'node:assert/strict';
import test from 'node:test';
import { shippingFee } from './pricing.ts';

test('standard base and extra kg boundary', () => {
  assert.equal(shippingFee(40, 5), 5);
  assert.equal(shippingFee(40, 5.1), 7);
});

test('free standard at $100, express surcharge still applies', () => {
  assert.equal(shippingFee(100, 10), 0);
  assert.equal(shippingFee(150, 3, true), 15);
});

test('rejects invalid inputs', () => {
  assert.throws(() => shippingFee(50, 0), RangeError);
  assert.throws(() => shippingFee(-1, 2), RangeError);
});
