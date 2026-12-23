# Adapter

## Definition

The Adapter pattern converts the interface of an existing class into another interface that clients expect, letting incompatible classes work together without modifying their source code.

## When to use

- You need to integrate a legacy or third-party class whose interface does not match what your application expects.
- You cannot (or should not) modify the existing class's source code.
- You want to keep your domain code decoupled from external SDK details (units, field names, status codes, or error shapes).

## When not to use

- You own both classes and can directly align their interfaces without adding an extra abstraction layer.
- Only one tiny mismatch exists in a single call site—a simple helper function is lighter than a full adapter class.
- The underlying APIs are so fundamentally different in behavior or lifecycle that a wrapper would hide important errors or semantics.
