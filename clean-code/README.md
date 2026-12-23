# Clean Code — Keep vs Rethink

**Keep**

- [keep-principles/](./keep-principles/README.md) — Naming, class size, flag args, early return

**Rethink**

- [function-granularity/](./function-granularity/README.md) — Cohesion > cắt vụn hàm
- [comments-why-not-what/](./comments-why-not-what/README.md) — Why/Contract/Warning > không viết What
- [composition-over-abstraction/](./composition-over-abstraction/README.md) — Composition + abstraction mỏng
- [error-handling-result-type/](./error-handling-result-type/README.md) — `Result<T, E>` cho domain, `throw` cho infra _(test)_
- [dry-ai-era/](./dry-ai-era/README.md) — Nới lỏng structure, giữ chặt business rules
- [tdd-ai-era/](./tdd-ai-era/README.md) — Spec-first harness thay micro-TDD _(test)_

```bash
cd clean-code && npm test
```
