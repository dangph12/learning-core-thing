import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import { AppModule, Onboarding } from "./main.ts";

test("Onboarding facade welcomes a valid user and rejects an empty one", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const onboarding = app.get(Onboarding);

    assert.equal(
      onboarding.onboard("user@example.mail"),
      "Welcome, user@example.mail!",
    );
    assert.equal(onboarding.onboard("   "), "Login failed");
  } finally {
    await app.close();
  }
});
