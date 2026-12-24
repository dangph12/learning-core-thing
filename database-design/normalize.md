# Normalize (Chuẩn hóa dữ liệu)

Tách bảng để **loại bỏ dữ liệu trùng lặp** và **tránh bất thường khi ghi** (Insert / Update / Delete anomaly). Thường dùng cho hệ thống giao dịch (**OLTP**).

## 3 dạng chuẩn hay dùng

- **1NF (First Normal Form):** Mỗi ô chỉ chứa **1 giá trị nguyên tử** (không lưu danh sách `"a, b, c"` trong 1 cột).
- **2NF (Second Normal Form):** Đạt 1NF + mọi cột không khóa phải phụ thuộc vào **toàn bộ** khóa chính (không phụ thuộc một phần vào composite key).
- **3NF (Third Normal Form):** Đạt 2NF + không có phụ thuộc bắc cầu (cột không khóa không phụ thuộc vào một cột không khóa khác).

## Ví dụ (Đơn hàng)

```sql
-- Chưa normalize: lặp tên khách và giá sản phẩm trên mỗi dòng
-- orders_raw(order_id, customer_name, product_name, price)

-- Đã normalize (3NF)
customers(id, full_name, email)
products(id, name, price)
orders(id, customer_id, created_at)
order_items(order_id, product_id, qty)
```

```sql
-- Khi đọc phải JOIN
SELECT o.id, c.full_name, p.name, oi.qty
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN order_items oi ON oi.order_id = o.id
JOIN products p ON p.id = oi.product_id;
```

**Ưu điểm:**
- Một sự thật chỉ nằm ở **1 nơi** (dễ update, không lệch dữ liệu).
- Tiết kiệm dung lượng, ghi (`INSERT`/`UPDATE`/`DELETE`) an toàn và nhất quán.

**Nhược điểm:**
- Query đọc phải `JOIN` nhiều bảng khi dữ liệu lớn.
- Không tối ưu cho truy vấn báo cáo/thống kê phức tạp (`GROUP BY`, `SUM` trên nhiều chiều).
