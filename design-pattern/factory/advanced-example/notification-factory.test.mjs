import assert from "node:assert/strict";
import test from "node:test";
import {
  EmailNotificationCreator,
  SmsNotificationCreator,
} from "./notification-factory.ts";

test("EmailNotificationCreator sends formatted email notifications", () => {
  const creator = new EmailNotificationCreator();
  assert.equal(creator.notify("  Welcome!  "), "[EMAIL] Welcome!");
});

test("SmsNotificationCreator sends formatted SMS notifications", () => {
  const creator = new SmsNotificationCreator();
  assert.equal(creator.notify("Code: 1234"), "[SMS] Code: 1234");
});

test("rejects empty notification messages", () => {
  const creator = new EmailNotificationCreator();
  assert.throws(() => creator.notify("   "), /cannot be empty/);
});
