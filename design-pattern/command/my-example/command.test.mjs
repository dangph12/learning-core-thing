import assert from "node:assert/strict";
import test from "node:test";
import { Invoker, MyCommand, Receiver } from "./command.ts";

test("invoker executes the command which delegates to receiver", () => {
  const receiver = new Receiver();
  const command = new MyCommand(receiver);
  const invoker = new Invoker(command);

  assert.equal(invoker.run(), "Receiver: Done");
});
