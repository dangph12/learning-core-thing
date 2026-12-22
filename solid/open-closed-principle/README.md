## In my word

Open to extension, closed to modification: add new behavior through extension points while keeping stable code unchanged where practical.

## Common QnA

### How does a design follow the Open/Closed Principle?

New behavior can be added through extension points without changing stable code that uses them.

### Does the principle mean existing code must never change?

No. It means new variations should not require repeatedly modifying stable code; legitimate requirement changes may still need edits.

### When is an abstraction a useful extension point?

When new implementations are likely and can be added without changing existing clients. Avoid abstractions that add complexity without that benefit.
