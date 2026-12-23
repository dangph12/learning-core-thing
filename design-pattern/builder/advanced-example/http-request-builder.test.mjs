import assert from "node:assert/strict";
import test from "node:test";
import { HttpRequestBuilder } from "./http-request-builder.ts";

test("builds a complete POST request fluently", () => {
  const request = new HttpRequestBuilder()
    .setMethod("POST")
    .setUrl("https://api.example.com/orders")
    .addHeader("Content-Type", "application/json")
    .addQueryParam("dryRun", "true")
    .setBody({ sku: "A1", qty: 2 })
    .setTimeoutMs(3_000)
    .build();

  assert.equal(request.method, "POST");
  assert.equal(request.url, "https://api.example.com/orders");
  assert.deepEqual(request.headers, { "Content-Type": "application/json" });
  assert.deepEqual(request.query, { dryRun: "true" });
  assert.deepEqual(request.body, { sku: "A1", qty: 2 });
  assert.equal(request.timeoutMs, 3_000);
});

test("rejects missing URL, non-positive timeout, and GET body", () => {
  assert.throws(() => new HttpRequestBuilder().build(), /URL is required/);
  assert.throws(
    () => new HttpRequestBuilder().setUrl("https://example.com").setTimeoutMs(0),
    /greater than 0/,
  );
  assert.throws(
    () =>
      new HttpRequestBuilder()
        .setMethod("GET")
        .setUrl("https://example.com")
        .setBody({ invalid: true })
        .build(),
    /cannot include a body/,
  );
});
