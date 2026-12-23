import assert from "node:assert/strict";
import test from "node:test";
import { StockTicker } from "./stock-ticker.ts";

test("broadcasts price changes and supports unsubscribe", () => {
  const ticker = new StockTicker();
  const receivedA = [];
  const receivedB = [];

  const unsubscribeA = ticker.subscribe((update) => receivedA.push(update));
  ticker.subscribe((update) => receivedB.push(update));

  ticker.setPrice("AAPL", 190);
  ticker.setPrice("AAPL", 190); // duplicate value ignored
  unsubscribeA();
  ticker.setPrice("AAPL", 195);

  assert.deepEqual(receivedA, [{ symbol: "AAPL", price: 190 }]);
  assert.deepEqual(receivedB, [
    { symbol: "AAPL", price: 190 },
    { symbol: "AAPL", price: 195 },
  ]);
});

test("rejects negative prices", () => {
  const ticker = new StockTicker();
  assert.throws(() => ticker.setPrice("AAPL", -1), /cannot be negative/);
});
