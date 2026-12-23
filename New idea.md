# Dự án AI Dự đoán: Trễ Tàu Container Dây Chuyền (Vessel Delay Cascade)

## 1. Dự đoán cái gì?
Dự đoán số ngày/giờ trễ lan truyền (ETA thực tế) và xác suất tàu container đến muộn hoặc bỏ cảng trung gian trong **3–14 ngày tới**, dựa trên hành trình vòng xoay thực tế của đúng con tàu đó (`IMO` / `MMSI`) và mức độ tắc nghẽn tại chuỗi cảng nó đang và sắp ghé (ví dụ: Thượng Hải, Ninh Ba, Thâm Quyến, Hồng Kông, Singapore → Cát Lái, Cái Mép, Hải Phòng, Mỹ/EU).

## 2. Giá trị thực tế & USP (Sản phẩm & Thị trường)
* **Bối cảnh nỗi đau:** Độ đúng giờ của tàu container toàn cầu rất thấp (~47% cuối năm 2026, riêng khu vực Châu Á có lúc xuống ~32%), thời gian trễ trung bình 5–7 ngày. Hãng tàu và cổng cảng cập nhật lịch rất chậm, gây thiệt hại trực tiếp: phí lưu container/lưu bãi (DEM/DET $30–$200+/ngày/cont), phụ thu hạ bãi sớm, phí cắm điện container lạnh, đứng chuyền nhà máy và phạt hợp đồng xuất khẩu.
* **Bản đồ cạnh tranh & Khe hở chiến lược (Wedge):**
  * *Tầng Enterprise ($15.000–$200.000/năm — project44, FourKites, Portcast, GoComet):* Tập trung hợp đồng tích hợp ERP phức tạp cho tập đoàn lớn, bỏ trống doanh nghiệp vừa và nghiệp vụ cảng bản địa tại Việt Nam.
  * *Tầng Tracking đại trà ($1–$2/cont — ShipsGo):* Tập trung theo dõi *sau khi hàng đã lên tàu (Post-departure)*, không giải bài toán *trước khi rút vỏ/hạ bãi*.
  * *Các hãng TMS nội địa VN (Smartlog, EcoTruck, Abivin):* Mạnh về vận tải đường bộ và quản lý bãi nội địa, chưa có lõi AI xử lý dữ liệu hàng hải AIS toàn cầu (có thể trở thành đối tác mua API).
* **USP cốt lõi — "Trợ lý Canh Lịch Tàu & Chặn Phí Phạt Cảng (Pre-Gate-In & DEM/DET Guard)":**
  * Đánh thẳng vào cửa sổ **3–5 ngày TRƯỚC KHI RÚT VỎ RỖNG / HẠ BÃI (Pre-Gate-In)** với chi phí tầm trung ($99–$499/tháng).
  * Tự động đối chiếu **ETA thực tế do AI tính** với **Giờ cắt máng (Closing Time) và Quy định mở bãi nhận hàng xuất (ERD / khung 1–2 ngày nhận cont lạnh tại Cát Lái)**.
  * Khi phát hiện **lệch pha > 24–48h**, bắn cảnh báo tiếng Việt qua **Zalo / Email** kèm ước tính tiền phạt lưu vỏ/điện lạnh sắp phát sinh.
  * *Nguyên tắc an toàn nghiệp vụ:* Không bao giờ khuyên chủ hàng tự ý bỏ qua Closing Time trên hệ thống cảng (phòng rủi ro tàu bỏ cảng trung gian chạy bù giờ — *Port Omission*), mà hướng dẫn hành động tự chủ an toàn: **(1) Lùi giờ rút vỏ rỗng khỏi depot & giữ hàng tại kho lạnh nhà máy** (tránh kích hoạt đồng hồ tính phí DET và tránh bị cổng cảng từ chối / thu phụ phí hạ sớm), đồng thời **(2) Gọi ép hãng tàu/Forwarder xác nhận *Revised Closing Time* sớm hoặc đổi booking kịp lúc**.
* **Khách hàng mục tiêu:**
  1. **Doanh nghiệp xuất khẩu hàng lạnh / nông thủy sản:** Nhạy cảm nhất vì quy định cảng Cát Lái chỉ nhận hạ bãi cont lạnh trước tối đa 1–2 ngày so với ETA và phí cắm điện bãi lạnh rất đắt.
  2. **Nhà máy sản xuất XNK (dệt may, da giày, gỗ, điện tử):** Chủ động lịch sản xuất, kho bãi, xe đầu kéo và tránh đứt chuyền / phạt tiến độ.
  3. **Công ty Forwarder cỡ vừa (50–300 nhân sự):** Tự động canh hàng trăm Booking/B/L hàng tuần (chỉ cần upload file Excel Booking có Tên tàu, chưa tốn phí API tra cứu container ở giai đoạn Pre-Gate-In) và chủ động báo sớm giữ khách B2B.

## 3. Bằng chứng kiểm chứng thực tế (Bài Test 1 — Cảng Cát Lái ngày 23/12/2026)
Đối chiếu trực tiếp 16 tàu container có lịch thương mại dự kiến cập/rời **Cảng Cát Lái** trong cửa sổ 1–5 ngày tới (24/12 – 28/12/2026) với tín hiệu định vị AIS thực tế:
* **Tỷ lệ lệch pha thông tin:** **7 / 16 tàu (~44%)** chắc chắn không thể về kịp lịch đang công bố cho chủ hàng, với độ trễ thông tin từ **1,5 đến 5 ngày** (ví dụ: tàu `MAERSK PORT KLANG` lịch rời Cát Lái 26/12 nhưng ngày 23/12 vẫn đang đi vào cảng Ninh Ba cách 1.543 hải lý → trễ 3–4 ngày; tàu `CNC PUMA` lịch rời Cát Lái 27/12 nhưng đang hướng về Thanh Đảo cách ~1.960 hải lý → trễ 4–5 ngày).
* **Chứng minh giá trị của mô hình Delay Cascade so với phép chia `Quãng đường / Vận tốc`:** Cùng có lịch cập Cát Lái ngày 28/12, tàu `SYMEON P` ở xa hơn (1.283 hải lý) nhưng chạy thẳng 17.3 knots ghé nhanh Hồng Kông nên về kịp; trong khi tàu `KYOTO EXPRESS` ở gần hơn (908 hải lý) nhưng đang thả neo chờ cầu (`At anchor`) ngoài Yantian mất 2,5 ngày nên chắc chắn trễ sang 29–30/12. Mô hình bắt buộc phải học được **độ trễ neo chờ & làm hàng tại chuỗi cảng trung gian**.
* **Lưu ý kỹ thuật rút ra từ thực tế:** Cần xử lý ngoại suy (*dead-reckoning* từ thời điểm bản tin cuối) cho vùng mù sóng AIS mặt đất ngoài khơi Biển Đông (hoặc dùng nguồn Satellite AIS khi chạy thương mại) để không báo trễ giả đối với các tàu đang chạy thẳng ngoài khơi.

## 4. Làm thế nào để dự đoán?
Kết hợp dữ liệu lịch sử hành trình hàng hải gắn mã tàu (`IMO` / `MMSI`) từ hệ thống định vị **AIS** với dữ liệu thời tiết biển và trạng thái tắc nghẽn tại từng cảng trên hành trình (số tàu đang thả neo tại vùng neo đậu / anchorage, thời gian chờ cầu & làm hàng trung bình theo từng bến) để huấn luyện mô hình chuỗi thời gian / đồ thị phụ thuộc (Gradient Boosting làm strong baseline, sau đó thử nghiệm Temporal Graph) dự đoán phân phối thời gian đến thực tế (Quantile Regression: P10 / P50 / P90).

## 5. Cách đánh giá dự đoán đúng/sai?
Chia tập train/test theo mốc thời gian và đánh giá theo các lát cắt ra quyết định trước khi tàu cập cảng (`T-7 ngày`, `T-5 ngày`, `T-3 ngày`, `T-1 ngày`). So sánh sai số dự báo (MAE theo giờ/ngày) và chất lượng cảnh báo lệch pha > 24h–48h (PR-AUC, Precision/Recall) với **2 mức baseline**:
1. ETA công bố trên lịch của hãng tàu / cảng.
2. Phép tính vật lý đơn giản (`Quãng đường biển còn lại / Vận tốc trung bình`).

## Note về nguồn dữ liệu & Chiến lược MVP
* **Giai đoạn dựng lõi AI (Miễn phí, không vướng Cold-Start):** Toàn cầu chỉ có khoảng ~6.000 tàu container hoạt động. Dùng bộ dữ liệu lịch sử **AIS mở của NOAA (MarineCadastre)** kết hợp thời tiết biển mở (ERA5 / Open-Meteo) để dựng chuỗi ghé cảng, đo độ tắc nghẽn vùng neo đậu và huấn luyện/kiểm thử mô hình bài bản mà không cần xin dữ liệu nội bộ của doanh nghiệp.
* **Giai đoạn MVP kiểm chứng khách hàng (Chi phí gần bằng 0):** Đánh vào khúc **Pre-Gate-In** nên khách hàng chỉ cần nhập **Tên tàu / Mã IMO + Ngày dự kiến / Closing Time trên Booking Note** (chưa cần mua API tra cứu số B/L đắt tiền ngay từ đầu), kết hợp luồng AIS live để phát cảnh báo lệch pha qua Zalo/Email.
* **Giai đoạn mở rộng thương mại (Live Full-flow):** Tích hợp nguồn **Satellite + Terrestrial AIS thương mại** (xóa vùng mù ngoài khơi) và lớp API tra cứu vận đơn/container (như Vizion, JSONCargo) để theo dõi xuyên suốt từ `Số Booking / Số B/L` đến khi giao hàng.
