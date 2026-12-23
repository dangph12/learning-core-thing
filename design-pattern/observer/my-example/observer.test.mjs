import assert from "node:assert/strict";
import test from "node:test";
import { ConcreteObserver, Publisher } from "./observer.ts";

test("notifies attached observers, deduplicates, and stops after detach", () => {
  const publisher = new Publisher();
  const observerA = new ConcreteObserver("Observer A");
  const observerB = new ConcreteObserver("Observer B");

  publisher.attach(observerA);
  publisher.attach(observerA); // duplicate attach is ignored
  publisher.attach(observerB);
  publisher.notify();

  assert.equal(observerA.receivedCount, 1);
  assert.equal(observerB.receivedCount, 1);

  publisher.detach(observerA);
  publisher.notify();

  assert.equal(observerA.receivedCount, 1);
  assert.equal(observerB.receivedCount, 2);
});
