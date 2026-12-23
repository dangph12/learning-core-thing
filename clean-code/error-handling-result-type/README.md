## In my word

- **Domain/Expected errors** → trả `Result<T, E>` (typed, ép caller xử lý, test gọn).
- **Infra/Unexpected errors** → vẫn `throw`, bắt tập trung ở Global Boundary.
