import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import { AppModule, CounterService } from "./example.ts";

test("Nest shares the default-scoped provider instance", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const first = app.get(CounterService);
    const second = app.get(CounterService);

    first.increment();

    assert.strictEqual(first, second);
    assert.equal(second.getValue(), 1);
  } finally {
    await app.close();
  }
});
