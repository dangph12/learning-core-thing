import assert from "node:assert/strict";
import test from "node:test";
import {
  CheckoutPricer,
  ExpressShipping,
  FreeOverThresholdShipping,
  StandardShipping,
} from "./shipping-cost-strategy.ts";

test("calculates shipping cost and swaps strategies at runtime", () => {
  const order = { weightKg: 3, subtotal: 40 };
  const pricer = new CheckoutPricer(new StandardShipping());

  assert.equal(pricer.quote(order), 11);

  pricer.setStrategy(new ExpressShipping());
  assert.equal(pricer.quote(order), 27);
});

test("applies free shipping when subtotal meets threshold", () => {
  const strategy = new FreeOverThresholdShipping(100, new StandardShipping());
  const pricer = new CheckoutPricer(strategy);

  assert.equal(pricer.quote({ weightKg: 2, subtotal: 100 }), 0);
  assert.equal(pricer.quote({ weightKg: 2, subtotal: 50 }), 9);
});

test("rejects negative order values", () => {
  const pricer = new CheckoutPricer(new StandardShipping());
  assert.throws(
    () => pricer.quote({ weightKg: -1, subtotal: 20 }),
    /cannot be negative/,
  );
});
