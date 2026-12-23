import assert from "node:assert/strict";
import test from "node:test";
import {
  AppendTextCommand,
  CommandHistory,
  TextDocument,
} from "./text-editor-commands.ts";

test("supports execute, undo, and redo across multiple commands", () => {
  const doc = new TextDocument();
  const history = new CommandHistory();

  history.run(new AppendTextCommand(doc, "Hello"));
  history.run(new AppendTextCommand(doc, " World"));
  assert.equal(doc.content, "Hello World");

  assert.equal(history.undo(), true);
  assert.equal(doc.content, "Hello");

  assert.equal(history.redo(), true);
  assert.equal(doc.content, "Hello World");
});

test("clears redo stack when a new command runs after undo", () => {
  const doc = new TextDocument();
  const history = new CommandHistory();

  history.run(new AppendTextCommand(doc, "A"));
  history.run(new AppendTextCommand(doc, "B"));
  history.undo();

  history.run(new AppendTextCommand(doc, "C"));
  assert.equal(doc.content, "AC");
  assert.equal(history.redo(), false);
});

test("returns false when undoing or redoing an empty stack", () => {
  const history = new CommandHistory();
  assert.equal(history.undo(), false);
  assert.equal(history.redo(), false);
});
