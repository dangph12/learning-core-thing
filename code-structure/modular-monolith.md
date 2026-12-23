# Modular Monolith

Vẫn deploy **1 ứng dụng duy nhất**, nhưng chia code theo **domain/module** độc lập; mỗi module bên trong có thể tự dùng N-Tiers hoặc Hexagonal gọn.

```text
src/
├── modules/
│   ├── orders/
│   │   ├── index.ts          # Public API duy nhất cho module khác gọi
│   │   ├── orders.controller.ts
│   │   ├── orders.service.ts
│   │   └── orders.repo.ts
│   └── billing/
│       ├── index.ts
│       └── ...
└── shared/                   # Chỉ chứa hạ tầng chung (logger, db, error base)
```

**Quy tắc cốt lõi:**

1. **Không import sâu** vào ruột module khác (chỉ gọi qua `index.ts` hoặc domain events).
2. **Không JOIN/query trực tiếp bảng DB** của module khác.
3. Dùng linter (`eslint` boundary rules / `dependency-cruiser`) để chặn vi phạm tự động.

**Ưu điểm:** Gom trọn 1 nghiệp vụ trong 1 folder, ít coupling, dễ tách microservice _khi thực sự cần_ (không phải trả phí distributed system quá sớm).

**Nhược điểm:**

- **Khó chia ranh giới domain từ đầu:** Chia sai phải refactor rất tốn công (data ownership lẫn lộn).
- **Cần kỷ luật để không import chéo:** Dễ bị dev/AI import chéo thẳng vào ruột module khác nếu không có lint rules chặn tự động.
- **Chi phí giao tiếp nội bộ:** Tách module kỹ quá (DTO mapping, event, public API) có thể gây boilerplate không cần thiết cho app nhỏ.
