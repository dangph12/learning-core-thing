# Observer

## Definition

The Observer pattern defines a one-to-many subscription mechanism so that when one object (the publisher/subject) changes state, all registered observers are notified automatically.

## When to use

- Multiple independent components need to react whenever a state change or event occurs.
- Subscribers need to attach and detach dynamically at runtime.
- You want the publisher decoupled from the concrete types of its listeners.

## When not to use

- Only one fixed object ever needs to respond—a direct method call is simpler and easier to trace.
- Complex chains of cascading notifications make control flow and debugging unpredictable.
- Subscribers might forget to unsubscribe, risking memory leaks in long-lived publishers.
