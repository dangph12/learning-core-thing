# Builder

## Definition

The Builder pattern separates the construction of a complex object from its representation, letting you assemble different configurations step by step using the same construction process.

## When to use

- An object has many optional parameters or configuration steps, and a telescoping constructor would be hard to read or maintain.
- You want to validate invariants before the final object is created (for example, rejecting a `GET` request with a body).
- You need to produce immutable objects or multiple representations using the same step-by-step API.

## When not to use

- The object is simple with only a few required fields—a plain constructor or object literal is clearer.
- Configuration can be cleanly handled with a single options object (`createUser({ name, role })`) without step-by-step validation or ordering.
- Adding a builder class introduces unnecessary boilerplate with no readability or safety benefit.
