# Vertical Slice Architecture

Chia code theo **từng tính năng/use-case cụ thể** (slice); mỗi slice tự gói đủ input, handler, query/DB riêng và có thể tự chọn cách code phù hợp (không ép chung 1 tầng trừu tượng).

```text
src/
├── features/
│   ├── orders/
│   │   ├── create-order.ts      # Request + validate + logic + SQL/DB cho 1 use-case
│   │   ├── cancel-order.ts
│   │   └── get-order-detail.ts
│   └── billing/
│       └── issue-invoice.ts
└── shared/                      # Chỉ chứa hạ tầng dùng chung (db, auth, logger)
```

**Chiều phụ thuộc:** Mỗi slice độc lập; tránh gọi chéo trực tiếp giữa các slice (nếu cần dùng chung thì đẩy xuống `shared/` hoặc bắn event).

**So với Modular Monolith:** Modular Monolith tổ chức theo _domain_ (bên trong vẫn hay chia controller/service/repo). Vertical Slice cắt thẳng theo _use-case_ — giảm tối đa tầng trung gian, thêm/xóa 1 tính năng chỉ đụng đúng 1 file/folder.

**Ưu điểm:** Ít boilerplate, dễ đọc 1 luồng từ đầu đến cuối, sửa tính năng này không sợ vỡ tính năng khác.

**Nhược điểm:** Dễ lặp code nhẹ giữa các slice (chấp nhận được nếu không lặp business rule cốt lõi).
