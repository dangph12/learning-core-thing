import assert from "node:assert/strict";
import test from "node:test";
import { ConfigStore } from "./config-store.ts";

test("callers share the same instance and values", () => {
  const firstCaller = ConfigStore.getInstance();
  const secondCaller = ConfigStore.getInstance();

  firstCaller.set("singleton-test", "shared");

  assert.strictEqual(firstCaller, secondCaller);
  assert.equal(secondCaller.get("singleton-test"), "shared");
});
