import assert from "node:assert/strict";
import test from "node:test";
import { Duck, FlyStrategy, SwimStrategy } from "./strategy.ts";

test("ducks delegate movement to their injected strategy", () => {
  const mallard = new Duck("Mallard", new FlyStrategy());
  const rubberDuck = new Duck("Rubber", new SwimStrategy());

  assert.equal(mallard.move(), "I am flying");
  assert.equal(rubberDuck.move(), "I am swimming");
});

test("duck can swap its strategy at runtime", () => {
  const mallard = new Duck("Mallard", new FlyStrategy());
  assert.equal(mallard.move(), "I am flying");

  mallard.setStrategy(new SwimStrategy());
  assert.equal(mallard.move(), "I am swimming");
});
