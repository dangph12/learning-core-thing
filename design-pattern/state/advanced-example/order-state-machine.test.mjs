import assert from "node:assert/strict";
import test from "node:test";
import { Order } from "./order-state-machine.ts";

test("follows happy path pending -> paid -> shipped", () => {
  const order = new Order();
  assert.equal(order.status, "pending");

  order.pay();
  assert.equal(order.status, "paid");

  order.ship();
  assert.equal(order.status, "shipped");
});

test("rejects illegal transitions", () => {
  const order = new Order();
  assert.throws(() => order.ship(), /unpaid/);

  order.pay();
  assert.throws(() => order.pay(), /already paid/);

  order.ship();
  assert.throws(() => order.cancel(), /Cannot cancel a shipped order/);
});

test("cancelled order rejects all further actions", () => {
  const order = new Order();
  order.cancel();
  assert.equal(order.status, "cancelled");

  assert.throws(() => order.pay(), /cancelled/);
  assert.throws(() => order.ship(), /cancelled/);
  assert.throws(() => order.cancel(), /already cancelled/);
});
