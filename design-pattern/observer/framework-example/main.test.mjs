import assert from "node:assert/strict";
import test from "node:test";
import { Publisher } from "./main.ts";

test("Publisher notifies RxJS subscribers and stops after unsubscribe", () => {
  const publisher = new Publisher();
  const receivedA = [];
  const receivedB = [];

  const subA = publisher.subscribe((update) => receivedA.push(update));
  const subB = publisher.subscribe((update) => receivedB.push(update));

  publisher.publish("First update");
  subA.unsubscribe();
  publisher.publish("Second update");
  subB.unsubscribe();

  assert.deepEqual(receivedA, ["First update"]);
  assert.deepEqual(receivedB, ["First update", "Second update"]);
});
