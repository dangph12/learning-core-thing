import assert from "node:assert/strict";
import test from "node:test";
import { Adaptee, Adapter, Target, clientCode } from "./adapter.ts";

test("client works with the default Target", () => {
  const target = new Target();
  assert.equal(clientCode(target), "Target: The default target's behavior");
});

test("adapter translates Adaptee specificRequest to Target request", () => {
  const adaptee = new Adaptee();
  const adapter = new Adapter(adaptee);

  assert.equal(adaptee.specificRequest(), ".eetpadA eht fo roivaheb laicepS");
  assert.equal(clientCode(adapter), "Special behavior of the Adaptee.");
});
