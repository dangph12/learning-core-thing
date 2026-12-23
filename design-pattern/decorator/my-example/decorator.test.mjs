import assert from "node:assert/strict";
import test from "node:test";
import { Espresso, WithCream, WithFoam } from "./decorator.ts";

test("base Espresso prepares without addons", () => {
  const drink = new Espresso();
  assert.equal(drink.prepare(), "Espresso");
});

test("decorators wrap the drink in order", () => {
  const order = new WithFoam(new WithCream(new Espresso()));
  assert.equal(order.prepare(), "Foam (Cream (Espresso))");
});
