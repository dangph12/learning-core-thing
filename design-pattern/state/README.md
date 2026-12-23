# State

## Definition

The State pattern lets an object alter its behavior when its internal state changes by delegating actions to separate state objects instead of using large conditional statements.

## When to use

- An object behaves differently depending on its current state, and the number of states is expected to grow.
- You want to replace large `if/else` or `switch` blocks that check `this.status` with small, focused state classes.
- Transitions between states follow clear rules (for example, `pending → paid → shipped`).

## When not to use

- The object only has 2 states and rarely changes—a simple boolean flag or small `if` is much cleaner.
- State transitions don't change behavior meaningfully—an enum/status field is enough.
- Creating a class per state adds too much boilerplate for trivial logic.
