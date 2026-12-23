# Decorator

## Definition

The Decorator pattern attaches additional responsibilities to an object dynamically by wrapping it in another object that implements the same interface.

## When to use

- You want to add optional behaviors (logging, caching, trimming, formatting, retries) without modifying the original class.
- Combining features via inheritance would cause a subclass explosion (`EspressoWithCreamAndFoam`).
- You need to stack or reorder behaviors flexibly at runtime.

## When not to use

- You only have a single fixed variant—simple inheritance or a function parameter is easier to read.
- Behavior depends heavily on the order of many stacked wrappers, making debugging hard to trace.
- You need to inspect or remove a specific wrapper deep inside the stack.
