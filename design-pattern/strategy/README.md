# Strategy

## Definition

The Strategy pattern defines a family of interchangeable algorithms, puts each one in its own class/function, and injects it into a context object so the behavior can be swapped at runtime.

## When to use

- You have multiple ways to perform the same task (shipping rates, sorting, compression, duck movement) and want to swap them without changing the caller.
- You want to replace growing `if/else` or `switch` blocks with small, focused strategy implementations.
- You want to reuse the same behavior across unrelated classes via composition instead of inheritance.

## When not to use

- You only have one or two algorithms that rarely change—a plain `if` statement or function argument is simpler.
- Creating a separate interface and classes adds boilerplate when passing a single callback function would do.
