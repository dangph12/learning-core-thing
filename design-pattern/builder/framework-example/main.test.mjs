import assert from "node:assert/strict";
import test from "node:test";
import { NestFactory } from "@nestjs/core";
import { AppModule, EmailBuilder } from "./main.ts";

test("EmailBuilder builds an email and resets state between builds", async () => {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const emailBuilder = app.get(EmailBuilder);

    const first = emailBuilder
      .setTo("a@example.com")
      .setSubject("Hello")
      .setBody("First message")
      .addCc("cc@example.com")
      .build();

    const second = emailBuilder
      .setTo("b@example.com")
      .setSubject("Hi")
      .setBody("Second message")
      .build();

    assert.deepEqual(first, {
      to: "a@example.com",
      subject: "Hello",
      body: "First message",
      cc: ["cc@example.com"],
    });

    assert.deepEqual(second, {
      to: "b@example.com",
      subject: "Hi",
      body: "Second message",
      cc: [],
    });
  } finally {
    await app.close();
  }
});
