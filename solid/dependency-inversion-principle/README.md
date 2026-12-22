## In my word

- Both high-level (the caller) and low-level (the called) should depend on abstraction, not detail

## Qna

### Does an abstraction have to be an interface?

No. It can be an interface, abstract class, or function contract; it should express what the high-level policy needs.

### How is dependency inversion different from dependency injection?

DIP is the design principle about dependency direction; dependency injection is one way to provide a concrete implementation.

### Where should the concrete implementation be selected?

At the composition root, where the application wires the abstraction to its implementation without making high-level code construct the detail.
