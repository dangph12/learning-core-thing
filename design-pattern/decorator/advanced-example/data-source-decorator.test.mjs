import assert from "node:assert/strict";
import test from "node:test";
import {
  PlainDataSource,
  RedactSecretDecorator,
  TimestampDecorator,
  TrimDecorator,
} from "./data-source-decorator.ts";

test("stacks trim, redact, and timestamp decorators cleanly", () => {
  const pipeline = new TimestampDecorator(
    new RedactSecretDecorator(new TrimDecorator(new PlainDataSource())),
    () => "2026-12-23",
  );

  assert.equal(
    pipeline.write("  user=alice secret=topsecret  "),
    "[2026-12-23] user=alice secret=***",
  );
});

test("decorators can be applied individually without changing PlainDataSource", () => {
  const source = new PlainDataSource();
  assert.equal(source.write("  raw  "), "  raw  ");

  const trimmed = new TrimDecorator(source);
  assert.equal(trimmed.write("  raw  "), "raw");
});
