import assert from "node:assert/strict";
import test from "node:test";
import { PlasticFactory, WoodFactory, runFactory } from "./factory.ts";

test("WoodFactory creates a WoodProduct and performs its operation", () => {
  assert.equal(runFactory(new WoodFactory()), "Factory work with Do wood thing");
});

test("PlasticFactory creates a PlasticProduct and performs its operation", () => {
  assert.equal(
    runFactory(new PlasticFactory()),
    "Factory work with Do plastic thing",
  );
});
