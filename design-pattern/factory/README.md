# Factory Method

## Definition

The Factory Method pattern defines an interface for creating an object in a base class, while letting subclasses decide which concrete class to instantiate.

## When to use

- You don't know ahead of time the exact types of objects your code will need to work with.
- You want to add new product types by creating a new subclass instead of modifying existing `if/else` or `switch` blocks (Open/Closed Principle).
- You want callers to depend on a shared `Product` / `Factory` abstraction instead of concrete classes (Dependency Inversion Principle).

## When not to use

- You only have one product type and no realistic plan to add more.
- Object creation is trivial and doesn't need subclassing—a plain `new` call or a simple helper function is easier to read.
