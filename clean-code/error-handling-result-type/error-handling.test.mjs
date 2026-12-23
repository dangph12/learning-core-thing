import assert from "node:assert/strict";
import test from "node:test";
import { DbError, placeOrder } from "./pragmatic/example.ts";

test("returns ok Result on valid order", () => {
  assert.deepEqual(placeOrder(2, 5), { ok: true, value: 200 });
});

test("returns typed domain errors without throwing", () => {
  assert.deepEqual(placeOrder(0, 5), { ok: false, error: { code: "INVALID_QTY" } });
  assert.deepEqual(placeOrder(10, 3), { ok: false, error: { code: "OUT_OF_STOCK", available: 3 } });
});

test("throws on unexpected infra error", () => {
  assert.throws(() => placeOrder(1, 5, true), DbError);
});
