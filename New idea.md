# Dự án AI Dự đoán: Trễ Chuyến Bay Dây Chuyền (Delay Cascade)

## 1. Dự đoán cái gì?
Dự đoán xác suất và số phút trễ lan truyền sang chuyến bay mục tiêu trong 3–12 giờ tới dựa trên diễn biến thực tế của đúng chiếc máy bay đó ở các chặng trước và tình trạng sân bay liên quan.

## 2. Có lợi ích gì?
Giúp hành khách biết sớm trước khi hãng thông báo để kịp đổi chuyến, cứu lịch nối chuyến hoặc chủ động giờ ra sân bay, tạo ra giá trị thực tế đủ rõ để người dùng sẵn sàng trả phí.

## 3. Làm thế nào để dự đoán?
Kết hợp dữ liệu lịch sử gắn mã đuôi máy bay (`tail number`) của BTS với dữ liệu vị trí bay trực tiếp từ OpenSky để huấn luyện mô hình đồ thị/chuỗi phụ thuộc thời gian (Gradient Boosting hoặc Temporal Graph) học quy luật lan truyền độ trễ và thời gian quay đầu.

## 4. Cách đánh giá dự đoán đúng/sai?
Chia tập train/test theo mốc thời gian và so sánh sai số phút (MAE) cùng chất lượng cảnh báo trễ trên 15 phút (PR-AUC, Precision/Recall) với baseline cộng dồn độ trễ chặng trước trừ thời gian quay đầu tối thiểu.

## Note về nguồn dữ liệu:
Hướng làm sản phẩm phủ toàn cầu (kể cả Việt Nam): Trả tiền mua API thương mại (như FlightAware AeroAPI, Cirium hoặc OAG). Ví dụ với FlightAware AeroAPI, gói Personal cho dùng thử miễn phí tối đa $5/tháng ($10 nếu góp dữ liệu ADS-B), còn dùng thương mại cần gói Standard tối thiểu $100/tháng và tính cước theo từng cụm 15 bản ghi trả về. 
Với mục tiêu trước mắt là dựng dự án AI để giải quyết bài toán cốt lõi, chỉ riêng bộ BTS TranStats (ghép thêm dữ liệu thời tiết mở) đã đủ sạch và đủ sâu để huấn luyện, dựng đồ thị chuỗi chuyến bay theo mã đuôi và kiểm thử mô hình bài bản mà không tốn chi phí hay vướng bản quyền.
