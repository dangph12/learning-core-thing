# Denormalize (Phi chuẩn hóa)

Chủ động **lưu trùng lặp dữ liệu** hoặc **gộp bảng** (phá vỡ 2NF/3NF) để **giảm `JOIN` / giảm tính toán** và **tăng tốc độ đọc**.

## Ví dụ SQL

```sql
-- Normalized (3NF): phải JOIN
SELECT o.id, o.created_at, c.full_name
FROM orders o
JOIN customers c ON c.id = o.customer_id;

-- Denormalized: lưu thêm customer_name thẳng vào orders
-- orders(id, customer_id, customer_name, total_amount, created_at)
SELECT id, created_at, customer_name
FROM orders;
```

## Vì sao là Anti-pattern trong OLTP?

- **Update anomaly:** Khách đổi tên ở `customers`, quên cập nhật `orders` → dữ liệu mâu thuẫn.
- **Write overhead:** Một thay đổi nhỏ phải `UPDATE` nhiều bảng / hàng nghìn dòng.
- **Tốn dung lượng** do nhân bản cùng dữ liệu trên nhiều dòng.

## Các kỹ thuật Denormalize phổ biến trong SQL

| Kỹ thuật | Ví dụ thực tế | Giải quyết vấn đề gì |
| :------- | :------------ | :------------------- |
| **Snapshot lịch sử** | `order_items.unit_price`, `orders.shipping_address` | Giữ đúng dữ liệu tại thời điểm mua (không bị đổi theo bảng gốc) |
| **Counter / Pre-aggregate** | `posts.comment_count`, `orders.total_amount`, `users.unread_count` | Tránh `COUNT(*)` / `SUM()` nặng mỗi lần tải trang |
| **Shortcut FK (Khóa ngoại tắt)** | Lưu thêm `tenant_id` / `company_id` thẳng ở `tasks` dù suy ra được qua `projects` | Filter theo tenant nhanh, không phải `JOIN` thêm tầng |
| **Materialized View / Summary Table** | `daily_revenue_summary`, `MATERIALIZED VIEW` (PostgreSQL) | Lưu sẵn kết quả query nặng, refresh định kỳ |
| **Cột `JSON` / `JSONB`** | `products.attributes`, `users.settings`, `audit_logs.payload` | Tránh tách quá nhiều bảng phụ cho thuộc tính động, ít dùng để `JOIN` |
| **One Big Table (OBT)** | Gộp phẳng cả Fact + Dim vào 1 bảng siêu rộng | Đọc cực nhanh không cần `JOIN` (ClickHouse / BigQuery / Snowflake) |
| **Star Schema (Fact & Dim)** | Gộp `category`, `brand` vào chung `dim_product` | Tối ưu báo cáo / BI (xem [fact-and-dimension.md](./fact-and-dimension.md)) |

## Liên hệ Anti-pattern giữa SQL và MongoDB

Bản chất giống nhau: đều là đánh đổi **đọc nhanh (lặp / nhúng)** vs **ghi an toàn, không phình (tách / tham chiếu)** — chỉ khác điểm xuất phát mặc định và giới hạn kỹ thuật.

| Tiêu chí | SQL (RDBMS) | MongoDB (NoSQL) |
| :------- | :---------- | :-------------- |
| **Mặc định ban đầu** | **Normalize** (tách bảng, nối bằng FK) | **Embed** (nhúng chung vào 1 document) |
| **Anti-pattern hay gặp** | Denormalize bừa trong OLTP → lệch dữ liệu, update anomaly | **Unbounded Array** (chạm giới hạn **16MB/document**), lặp dữ liệu hay đổi, hoặc tách kiểu 3NF quá mức gây lạm dụng `$lookup` |
| **Khi nào nên lặp / nhúng** | Snapshot lịch sử, counter, báo cáo (Fact/Dim, OBT) | Dữ liệu **1–ít**, ít đổi, luôn đọc kèm document cha |

**Chốt lại:** Denormalize **không tự động là anti-pattern**. Nó chỉ thành anti-pattern khi lặp **dữ liệu thay đổi thường xuyên** hoặc nhúng **dữ liệu tăng trưởng vô hạn** mà không có kế hoạch đồng bộ. Luôn **Normalize (3NF) trước**, chỉ denormalize khi nghiệp vụ cần snapshot hoặc đo thực tế thấy `JOIN` / `COUNT(*)` bị chậm.
