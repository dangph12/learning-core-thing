import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import { AppModule, Lamp, OffState, OnState } from "./main.ts";

test("Lamp toggles between OffState and OnState on press()", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const lamp = app.get(Lamp);
    assert.ok(lamp.state instanceof OffState);

    lamp.press();
    assert.ok(lamp.state instanceof OnState);

    lamp.press();
    assert.ok(lamp.state instanceof OffState);
  } finally {
    await app.close();
  }
});
