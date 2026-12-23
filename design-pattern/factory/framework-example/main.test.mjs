import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import { AppModule, ConsoleLogger, LOGGER } from "./main.ts";

test("Nest provides ConsoleLogger via useFactory and LOGGER token", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const logger = app.get(LOGGER);

    assert.ok(logger instanceof ConsoleLogger);
    assert.equal(logger.log("Factory created me!"), "[CONSOLE] Factory created me!");
  } finally {
    await app.close();
  }
});
