## In my word

Break a big one interface to multiple small ones.

## Qna

### Does ISP mean every interface should have one method?

No. Group operations that serve the same client; split interfaces when clients need different capabilities.

### When should an interface be split?

When clients depend on operations they do not use or must implement unsupported methods.

### Can one class implement several small interfaces?

Yes. A class can combine the capabilities it supports while each client depends only on the interface it needs.
