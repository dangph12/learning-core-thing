# Facade

## Definition

The Facade pattern provides a single simplified interface to a complex subsystem of classes, making it easier for callers to perform common workflows without coupling directly to every subsystem detail.

## When to use

- A workflow requires coordinating several classes in a specific order (for example, initializing devices or placing an order across inventory, payment, and shipping).
- You want to reduce coupling between client code and internal subsystem classes.
- You want a clean entry point for a layered architecture or legacy subsystem.

## When not to use

- The subsystem only has one simple class—wrapping it adds an unnecessary layer.
- Callers frequently need fine-grained control over every subsystem option anyway.
- The facade grows into a "god object" that holds business logic from every part of the app.
