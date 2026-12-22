import assert from "node:assert/strict";
import test from "node:test";
import { FeatureFlagRegistry } from "./feature-flag-registry.ts";

test("shares registered flags across callers", () => {
  const first = FeatureFlagRegistry.getInstance();
  const second = FeatureFlagRegistry.getInstance();

  first.register("advanced-shared-flag", true);

  assert.strictEqual(first, second);
  assert.equal(second.isEnabled("advanced-shared-flag"), true);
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
  assert.throws(
    () => FeatureFlagRegistry.getInstance().isEnabled("unknown-flag"),
    /is not registered/,
  );
});
