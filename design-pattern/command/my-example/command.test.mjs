import assert from "node:assert/strict";
import test from "node:test";
import { MyCommand, Receiver } from "./command.ts";

test("MyCommand delegates execution to receiver", () => {
  const receiver = new Receiver();
  const command = new MyCommand(receiver);

  assert.equal(command.execute(), "Receiver: Done");
});
