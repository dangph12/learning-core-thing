# Fact & Dimension (Dimensional Modeling)

Fact & Dim không chỉ là cách đặt tên bảng (`fact_`, `dim_`), mà là một **trường phái thiết kế database** (**Dimensional Modeling** — Ralph Kimball) cho **phân tích & báo cáo (OLAP / Data Warehouse)**, ưu tiên tốc độ `SUM`, `COUNT`, `GROUP BY`.

## 2 vai trò chính trong thiết kế

- **Fact Table (Bảng sự kiện):** Lưu **con số đo lường** (metrics) và **khóa ngoại** trỏ ra các bảng Dimension. Rất nhiều dòng, ít cột chữ.
  - Ví dụ: `fact_sales(sale_id, date_id, product_id, store_id, qty, revenue)`
- **Dimension Table (Bảng chiều phân tích):** Lưu **ngữ cảnh mô tả** (ai, cái gì, ở đâu, khi nào) để lọc và `GROUP BY`. Ít dòng hơn, thường được **denormalize** (gộp `category`, `brand` vào chung `dim_product`).
  - Ví dụ: `dim_product(product_id, name, category, brand)`
  - `dim_date(date_id, day, month, quarter, year)`
  - `dim_store(store_id, store_name, city, region)`

*(Thường kết hợp **surrogate key** và **SCD — Slowly Changing Dimension** để giữ lịch sử thay đổi của Dimension, ví dụ khách hàng đổi tỉnh thì báo cáo năm trước vẫn tính theo tỉnh cũ.)*

## Ví dụ truy vấn phân tích

```sql
SELECT d.year, p.category, SUM(f.revenue) AS total_revenue
FROM fact_sales f
JOIN dim_date d ON d.date_id = f.date_id
JOIN dim_product p ON p.product_id = f.product_id
WHERE d.year = 2026
GROUP BY d.year, p.category;
```

## 3 biến thể Schema trong Dimensional Modeling

- **Star Schema (Ngôi sao):** Dimension được **denormalize** phẳng → `JOIN` **1 tầng**, SQL ngắn, phổ biến nhất.
  ```text
  dim_product(id, name, category_name, brand_name) ──┐
                                                     ├── fact_sales
  dim_store(id, store_name, city, region)          ──┘
  ```
- **Snowflake Schema (Bông tuyết):** Dimension được **normalize** tách thêm bảng con → ít lặp dữ liệu hơn nhưng phải `JOIN` **nhiều tầng**.
  ```text
  dim_category ── dim_product ──┐
  dim_brand    ──┘              ├── fact_sales
  dim_region   ── dim_store   ──┘
  ```
- **Galaxy Schema (Fact Constellation):** Nhiều bảng `fact_` **dùng chung** các bảng `dim_` (*conformed dimensions*) — thường gặp khi Data Warehouse có nhiều nghiệp vụ liên quan.
  ```text
  fact_sales   ──┬── dim_date
  fact_returns ──┼── dim_product
                 └── dim_store
  ```

| Tiêu chí | Star | Snowflake | Galaxy |
| :------- | :--- | :-------- | :----- |
| **Bảng Dimension** | Denormalize (phẳng) | Normalize (tách nhỏ) | Dùng chung giữa nhiều Fact |
| **Số tầng `JOIN`** | 1 tầng | Nhiều tầng | Tùy từng Fact (thường 1 tầng) |
| **Khi nào dùng** | Hầu hết dashboard/BI (mặc định) | Dim rất lớn, phân cấp sâu | Nhiều quy trình (bán hàng, trả hàng, tồn kho...) |

## Galaxy Schema khác gì Normalize (3NF)?

| Tiêu chí | Galaxy Schema (OLAP) | Normalize / 3NF (OLTP) |
| :------- | :------------------- | :--------------------- |
| **Cấu trúc thật sự** | **Nhiều Star Schema ghép lại** — dùng chung bảng `dim_` | Các bảng entity tách nhỏ theo phụ thuộc hàm, **không có** khái niệm Fact/Dim |
| **Bên trong bảng `dim_`** | **Vẫn denormalize phẳng** | **Tách hết** (`products` → `categories`, `brands`...) |
| **Cách `JOIN`** | Mỗi Fact chỉ `JOIN` **1 tầng** ra Dim; 2 Fact tổng hợp qua Dim dùng chung | `JOIN` nối chuỗi nhiều tầng (`orders → order_items → products → categories`) |
| **Mục đích** | So sánh số liệu giữa nhiều nghiệp vụ (`fact_sales` vs `fact_returns`) | Đảm bảo ghi/sửa từng giao dịch đơn lẻ nhất quán |
