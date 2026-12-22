## In my word

A child not break the rightness of parent.

## Common QnA

### Can a subtype change a base method's behavior?

Yes, as long as it honors the base contract: it must not require stricter inputs or weaken expected guarantees.

### What can signal an LSP violation?

Clients that use a base type should not need subtype checks or special cases to avoid unexpected behavior.

### How can tests check LSP?

Run the same behavioral contract tests against each subtype, not just checks that method signatures match.