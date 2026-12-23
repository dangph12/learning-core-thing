import assert from "node:assert/strict";
import test from "node:test";
import {
  LegacyBankAdapter,
  LegacyBankClient,
} from "./payment-gateway-adapter.ts";

test("converts dollars to cents and maps 200 to succeeded", () => {
  const adapter = new LegacyBankAdapter(new LegacyBankClient());
  const result = adapter.charge({
    amountDollars: 19.99,
    currency: "USD",
    referenceId: "ORD-1",
  });

  assert.deepEqual(result, {
    transactionId: "LEGACY-ORD-1-1999",
    status: "succeeded",
  });
});

test("maps legacy 202 response to pending status", () => {
  const adapter = new LegacyBankAdapter(new LegacyBankClient());
  const result = adapter.charge({
    amountDollars: 1500,
    currency: "EUR",
    referenceId: "ORD-2",
  });

  assert.equal(result.status, "pending");
  assert.equal(result.transactionId, "LEGACY-ORD-2-150000");
});

test("throws clear errors for invalid requests and legacy failures", () => {
  const adapter = new LegacyBankAdapter(new LegacyBankClient());

  assert.throws(
    () =>
      adapter.charge({
        amountDollars: 10,
        currency: "USD",
        referenceId: "   ",
      }),
    /cannot be empty/,
  );

  assert.throws(
    () =>
      adapter.charge({
        amountDollars: 0,
        currency: "USD",
        referenceId: "ORD-3",
      }),
    /Legacy payment failed \(402\): Amount must be positive/,
  );
});
