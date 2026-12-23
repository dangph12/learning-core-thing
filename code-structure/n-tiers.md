# N-Tiers (Layered Architecture)

Chia code theo **tầng kỹ thuật**; tầng trên chỉ gọi tầng ngay dưới.

```text
src/
├── controllers/   # HTTP, validate input, map response
├── services/      # Business logic
├── repositories/  # Query DB
└── entities/      # DB models
```

**Chiều phụ thuộc:** `Controller -> Service -> Repository -> DB`

**Ưu điểm:** Đơn giản, onboarding nhanh, hợp CRUD nhỏ.

**Nhược điểm:**

- Sửa 1 tính năng phải nhảy qua 3–4 folder khác nhau.
- `Service` dễ phình thành _God Service_ và gọi chéo lẫn nhau (spaghetti).
- Dễ bị _leaky abstraction_ (controller biết chi tiết ORM/DB).
