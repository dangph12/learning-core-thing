import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import { AppModule, LightOnCommand } from "./main.ts";

test("Nest resolves LightOnCommand and executes it", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const command = app.get(LightOnCommand);
    assert.equal(command.execute(), "Light is on");
  } finally {
    await app.close();
  }
});
