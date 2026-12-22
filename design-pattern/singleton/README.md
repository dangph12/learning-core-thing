# Singleton

The Singleton pattern provides one shared instance of a class. Use it when one instance is a real requirement; for application services, dependency-injection containers often provide a better-managed singleton scope.

Each example keeps its implementation in one source file and its checks in one test file.

## Advanced exercise: eager feature-flag Singleton

### Challenge

Implement a feature-flag registry that uses eager initialization: create exactly one instance when the module loads, then return that same instance to every caller.

### Requirements

- Keep construction private.
- Allow each non-empty flag name to be registered only once.
- Preserve `false` as a valid flag value.
- Throw a clear error when a caller checks an unregistered flag.

Try implementing the requirements, then compare your solution with the [reference code](./advanced-example/feature-flag-registry.ts). The [unit tests](./advanced-example/feature-flag-registry.test.mjs) are the acceptance criteria. Run them from `design-pattern/` with `npm run singleton:test`.
