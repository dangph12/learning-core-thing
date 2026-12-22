## In my word

A class/function have only one reason to change, NOT a class/function do only one thing.

## Common QnA

### Can one module support several features and still follow SRP?

Yes, if the features serve the same responsibility and tend to change for the same reasons.

### When do separate change requests suggest multiple responsibilities?

When they come from independent concerns and can change without affecting each other.

### How can splitting a module make the design worse?

If the new pieces must coordinate closely or change together, the split may add coupling instead of isolating change.
