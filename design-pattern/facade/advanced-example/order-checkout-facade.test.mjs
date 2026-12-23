import assert from "node:assert/strict";
import test from "node:test";
import {
  InventoryService,
  OrderCheckoutFacade,
  PaymentService,
  ShippingService,
} from "./order-checkout-facade.ts";

test("places an order across inventory, payment, and shipping", () => {
  const facade = new OrderCheckoutFacade(
    new InventoryService(),
    new PaymentService(),
    new ShippingService(),
  );

  assert.deepEqual(facade.placeOrder("sku-1", 2, 100), {
    orderId: "ORD-sku-1-2",
    trackingCode: "SHIP-sku-1-x2",
  });
});

test("rejects out-of-stock items", () => {
  const facade = new OrderCheckoutFacade(
    new InventoryService(),
    new PaymentService(),
    new ShippingService(),
  );

  assert.throws(
    () => facade.placeOrder("sku-2", 1, 50),
    /Insufficient stock for sku-2/,
  );
});

test("releases reserved inventory when payment is declined", () => {
  const inventory = new InventoryService();
  const facade = new OrderCheckoutFacade(
    inventory,
    new PaymentService(),
    new ShippingService(),
  );

  assert.throws(
    () => facade.placeOrder("sku-1", 5, 5_000),
    /Payment declined/,
  );

  // Stock was released, so a valid follow-up order for all 5 succeeds
  const retry = facade.placeOrder("sku-1", 5, 250);
  assert.equal(retry.trackingCode, "SHIP-sku-1-x5");
});
