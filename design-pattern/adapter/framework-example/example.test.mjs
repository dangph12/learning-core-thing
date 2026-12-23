import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import {
  APP_LOGGER,
  AppModule,
  GreetingService,
  LegacyLoggerAdapter,
} from "./example.ts";

test("Nest injects LegacyLoggerAdapter behind the APP_LOGGER token", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const logger = app.get(APP_LOGGER);
    const greetingService = app.get(GreetingService);

    assert.ok(logger instanceof LegacyLoggerAdapter);
    assert.equal(greetingService.greet("Adapter"), "[INFO] Hello, Adapter");
  } finally {
    await app.close();
  }
});
