import assert from "node:assert/strict";
import test from "node:test";
import { FeatureFlagRegistry } from "./feature-flag-registry.ts";

test("callers share the eagerly initialized instance", () => {
  const first = FeatureFlagRegistry.getInstance();
  const second = FeatureFlagRegistry.getInstance();

  assert.strictEqual(first, second);
  assert.equal(first.isEnabled("new-checkout"), true);
  assert.equal(second.isEnabled("beta-reports"), false);
});

test("preserves a registered false value", () => {
  const registry = FeatureFlagRegistry.getInstance();
  registry.register("advanced-disabled-flag", false);

  assert.equal(registry.isEnabled("advanced-disabled-flag"), false);
});

test("rejects empty and duplicate names", () => {
  const registry = FeatureFlagRegistry.getInstance();
  registry.register("advanced-duplicate-flag", true);

  assert.throws(() => registry.register("  ", true), /cannot be empty/);
  assert.throws(
    () => registry.register("advanced-duplicate-flag", false),
    /already registered/,
  );
});

test("rejects unknown flags", () => {
  const registry = FeatureFlagRegistry.getInstance();
  assert.throws(
    () => registry.isEnabled("unknown-flag"),
    /is not registered/,
  );
});
