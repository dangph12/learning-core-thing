import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import { AppModule, Duck, SwimStrategy } from "./main.ts";

test("Duck gets initial FlyStrategy from Nest DI and can swap at runtime", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const duck = app.get(Duck);
    assert.equal(duck.move(), "I am flying");

    duck.setStrategy(new SwimStrategy());
    assert.equal(duck.move(), "I am swimming");
  } finally {
    await app.close();
  }
});
