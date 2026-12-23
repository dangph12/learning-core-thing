# Dự án AI Dự đoán: Trễ Tàu Container Dây Chuyền (Vessel Delay Cascade)

## 1. Dự đoán cái gì?
Dự đoán số ngày/giờ trễ lan truyền (ETA thực tế) và xác suất tàu container đến muộn hoặc cắt cảng trong **3–14 ngày tới**, dựa trên hành trình vòng xoay thực tế của đúng con tàu đó (`IMO` / `MMSI`) và mức độ tắc nghẽn tại các cảng nó đang và sắp ghé (ví dụ: Thượng Hải, Ninh Ba, Singapore → Cát Lái, Hải Phòng, Mỹ/EU).

## 2. Giá trị thực tế & USP (Sản phẩm & Thị trường)
* **Bối cảnh nỗi đau:** Độ đúng giờ của tàu container toàn cầu rất thấp (~47% cuối năm 2026, riêng khu vực Châu Á có lúc xuống ~32%), thời gian trễ trung bình 5–7 ngày. Hãng tàu cập nhật ETA rất chậm, trong khi trễ tàu gây thiệt hại trực tiếp: phí lưu container/lưu bãi (DEM/DET $30–$200+/ngày/cont), đứng chuyền nhà máy, rớt tàu (rolled cargo) và phạt hợp đồng xuất khẩu.
* **USP cốt lõi:** Đóng gói năng lực dự báo trễ dây chuyền (vốn chỉ có ở các nền tảng Enterprise $50.000–$200.000/năm như project44, FourKites, Windward) thành **công cụ gọn nhẹ, tự phục vụ với chi phí chỉ bằng 1/50 ($99–$499/tháng)** — nhập mã tàu hoặc số vận đơn (B/L) để nhận cảnh báo sớm hơn hãng tàu **3–7 ngày** qua Email/Zalo/Slack.
* **Khách hàng mục tiêu (Nhóm mất tiền thật và hành động được ngay):**
  1. **Doanh nghiệp xuất khẩu hàng lạnh / nông thủy sản:** Lùi lịch thu hoạch/đóng cont lạnh hoặc đổi chuyến kịp lúc, tránh phí điện lạnh & lưu bãi đắt đỏ.
  2. **Nhà máy sản xuất XNK (dệt may, da giày, gỗ, điện tử):** Chủ động điều chỉnh lịch sản xuất, kho bãi, xe đầu kéo và xử lý sớm đơn hàng có nguy cơ bị đối tác phạt tiến độ.
  3. **Công ty Forwarder cỡ vừa (50–300 nhân sự):** Tự động theo dõi hàng trăm–hàng nghìn lô hàng thay vì check tay trên web hãng tàu, chủ động báo sớm cho chủ hàng để giữ chân khách B2B (áp dụng được cả tại Việt Nam lẫn thị trường Global).

## 3. Làm thế nào để dự đoán?
Kết hợp dữ liệu lịch sử hành trình hàng hải gắn mã tàu (`IMO` / `MMSI`) từ hệ thống định vị **AIS** với dữ liệu thời tiết biển và trạng thái tắc nghẽn tại cảng (số tàu đang neo chờ tại vùng neo đậu / anchorage, thời gian làm hàng trung bình tại bến) để huấn luyện mô hình chuỗi thời gian / đồ thị phụ thuộc (Gradient Boosting hoặc Temporal Graph) học quy luật lan truyền độ trễ qua từng chặng cảng.

## 4. Cách đánh giá dự đoán đúng/sai?
Chia tập train/test theo mốc thời gian (và đánh giá theo nhiều lát cắt trước khi cập cảng như `T-7 ngày`, `T-5 ngày`, `T-3 ngày`, `T-1 ngày`). So sánh sai số dự báo (MAE theo giờ/ngày) và chất lượng cảnh báo trễ nặng trên 24h–48h (PR-AUC, Precision/Recall) với baseline dựa trên ETA công bố của hãng tàu hoặc ước tính quãng đường chia vận tốc trung bình.

## Note về nguồn dữ liệu & Chiến lược MVP
* **Giai đoạn dựng lõi AI (Miễn phí, không vướng Cold-Start):** Toàn cầu chỉ có khoảng ~6.000 tàu container hoạt động. Có thể bắt đầu ngay bằng bộ dữ liệu lịch sử **AIS mở của NOAA (MarineCadastre)** kết hợp dữ liệu thời tiết biển mở (ERA5 / Open-Meteo) để dựng chuỗi ghé cảng, đo độ tắc nghẽn vùng neo đậu và kiểm chứng mô hình bài bản mà không cần xin dữ liệu nội bộ của doanh nghiệp.
* **Giai đoạn ra sản phẩm chạy thực tế (Live):** Kết hợp luồng **AIS live** (như AISStream hoặc các nhà cung cấp AIS vệ tinh/ven biển thương mại) với lớp API tra cứu vận đơn/container (như Vizion, JSONCargo) để ánh xạ từ `Số B/L / Số Container` sang đúng con tàu đang chở hàng.
