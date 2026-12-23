import assert from "node:assert/strict";
import test from "node:test";
import { Builder } from "./builder.ts";

test("builds a full product with parts A, B, and C", () => {
  const builder = new Builder();
  builder.setPartA();
  builder.setPartB();
  builder.setPartC();

  const fullProduct = builder.build();
  assert.deepEqual(fullProduct.parts, ["PartA", "PartB", "PartC"]);
  assert.equal(fullProduct.listParts(), "Product parts: PartA, PartB, PartC");
});

test("resets internal state after build() for the next product", () => {
  const builder = new Builder();
  builder.setPartA();
  builder.setPartB();
  const first = builder.build();

  builder.setPartA();
  builder.setPartC();
  const second = builder.build();

  assert.deepEqual(first.parts, ["PartA", "PartB"]);
  assert.deepEqual(second.parts, ["PartA", "PartC"]);
  assert.notStrictEqual(first, second);
});
