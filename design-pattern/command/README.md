# Command

## Definition

The Command pattern turns a request into a standalone object containing everything needed to execute it. This lets you parameterize callers with actions, queue or log requests, and support undo/redo operations.

## When to use

- You need to decouple the object that triggers an action (`Invoker`) from the object that performs it (`Receiver`).
- You want to support undo/redo history, retries, or queuing of operations.
- You want to compose or schedule actions as first-class objects.

## When not to use

- A direct method call is clear enough and you don't need queuing, logging, or undo/redo.
- Wrapping every simple function call in a command class adds boilerplate with no flexibility benefit.
