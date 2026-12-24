# Dự án AI Dự đoán: Trễ Tàu Container Dây Chuyền (Vessel Delay Cascade)
*(Tài liệu tổng hợp toàn bộ phân tích Sản phẩm, Thị trường, Phản biện & Định hướng Pet Project)*

---

## 1. Giới thiệu nhanh trong 3 câu (Elevator Pitch "Bọc thép")
> Khi hàng xuất khẩu còn nằm trong kho tại Việt Nam, con tàu sắp vào đón hàng thường bị kẹt dây chuyền ở các cảng nước ngoài 5–7 ngày mà hãng tàu báo rất muộn. Dù mọi tàu biển đều đã có sẵn định vị vị trí công khai (AIS), việc chỉ nhìn chấm tọa độ trên biển không cho biết tàu sẽ mất thêm bao nhiêu ngày xếp hàng chờ cầu ở các cảng trung gian phía trước. Dự án dùng AI học quy luật tắc nghẽn của cả chuỗi cảng để cảnh báo trễ sớm 3–7 ngày, giúp doanh nghiệp kịp lùi lịch rút vỏ và đóng hàng trước khi mất oan hàng chục triệu phí phạt cảng.

---

## 2. Hành trình Brainstorm & Lý do Xoay trục (Pivot Log)
Dự án đi qua 3 vòng lọc thực tế khắc nghiệt để tránh bẫy *"giải pháp đi tìm vấn đề"*:

1. **Ý tưởng gốc — Dự đoán Trễ Chuyến Bay Dây Chuyền (`tail number` + BTS + OpenSky):**
   * *Điểm hay:* Bài toán đồ thị/chuỗi thời gian rất đẹp, có sẵn dữ liệu mở BTS sạch để train.
   * *Lý do loại về mặt thương mại:*
     * **B2C:** Đối đầu trực diện **Flighty** (rất mạnh trên iOS); vướng nghịch lý *"biết sớm 6 tiếng nhưng hãng chưa công bố trễ chính thức thì vẫn không đổi vé miễn phí được"*; mô hình freemium dễ cháy tiền mua API dữ liệu bay toàn cầu.
     * **B2B vận tải mặt đất (Case study đội xe điện Green SM >100.000 xe, 54,5% thị phần):** Dù ~60% chuyến bay trễ ở VN là do tàu bay về muộn và đội xe điện có nỗi đau lệch sóng cầu/lịch sạc pin ở sân bay, nhưng vướng 3 rào cản chí mạng: **(a)** Ông lớn như Green SM có đội ngũ IT/AI nội bộ tự làm được; **(b)** Nhà xe nhỏ quen chấp nhận chịu pain, ngại mua SaaS; **(c)** Tài xế tự do có "cảm biến miễn phí" là chính hành khách tự nhắn Zalo báo trễ.
2. **Vòng thử nghiệm các hướng xoay trục khác:**
   * Đã xét và loại các bài toán thiên về phần mềm quản trị nội bộ (CRM/ERP/HRM như chống bom COD, xếp ca nhân sự, chống bỏ lịch hẹn nha khoa, tồn kho phụ tùng...) vì thiếu lợi thế dữ liệu bên ngoài.
   * Giữ lại so kè cuối cùng với **Dự đoán tồn kho & chống hủy hàng tươi sống F&B**, nhưng loại F&B vì: **(a) Kẹt Cold-Start** (phải xin được dữ liệu POS + định lượng nguyên liệu nhạy cảm và bẩn của chuỗi F&B mới train được model, trong khi không có sẵn quan hệ với chủ chuỗi) và **(b) Nguy cơ bị nền tảng POS (KiotViet, Sapo, iPOS) nuốt gọn** bằng một tính năng tích hợp rẻ tiền.
3. **Chốt hướng Tàu Container Dây Chuyền (Vessel Delay Cascade):**
   * Giữ trọn vẹn cái hay nhất của ý tưởng máy bay (dùng dữ liệu định vị bên ngoài `IMO/MMSI` + AIS để tạo **lợi thế thông tin bất đối xứng**, tự chủ 100% dữ liệu để dựng và chứng minh AI trước khi cần khách hàng).
   * Khắc phục triệt để điểm yếu thương mại của hàng không: **Thùng container không biết nhắn tin báo trễ**, độ trễ tính bằng **tuần** (5–7 ngày thay vì 45 phút), và trễ tàu đánh thẳng vào **tiền phạt lưu cont/lưu bãi/điện lạnh** đếm được ngay bằng tiền mặt.

---

## 3. Chuyên mục Phản biện Sâu: 3 Câu hỏi "Xoáy" Kinh điển & Câu trả lời Thực chất

### Câu hỏi 1 (Quan trọng nhất): *"Mọi con tàu biển đều đã có gắn định vị thời gian thực (AIS) rồi, mở bản đồ nhìn vị trí tàu cập nhật real-time là xong, cần gì làm AI dự đoán nữa?"*

Đây là hiểu lầm phổ biến nhất của người ngoài ngành vận tải biển (đánh đồng **"Biết vị trí hiện tại — Real-time Tracking"** với **"Dự báo thời gian đến qua chuỗi nút thắt — Cascade Prediction"**). Thực tế có sẵn định vị tàu trên toàn cầu từ nhiều năm nay nhưng doanh nghiệp vẫn mất tiền phạt mỗi tuần vì **4 lý do cốt lõi**:

1. **Chấm tọa độ trên biển không nhìn thấy "kẹt xe" ở chuỗi cảng phía trước (Ẩn dụ Google Maps):**
   * Nhìn định vị thấy con tàu cách Cát Lái 900 hải lý chỉ giống như thấy chiếc xe cách bạn 5km trên bản đồ — chấm GPS hoàn toàn không cho biết trước mặt nó còn phải ghé 1–2 cảng trung chuyển (như Yantian, Hồng Kông, Singapore), và tại cảng đó đang có **40 con tàu khác xếp hàng thả neo chờ cầu bến mất 2,5–4 ngày** cộng thêm 1 ngày bốc dỡ hàng.
   * Khác với ô tô chạy thẳng một mạch từ A đến B, tàu container chạy theo **vòng xoay nhiều cảng (port rotation)**: độ trễ sinh ra chủ yếu ở **vùng neo đậu chờ cầu (anchorage queue) và thời gian làm hàng tại cảng trung gian**, chứ không phải lúc tàu đang chạy ngoài biển.
2. **Bằng chứng thực tế "bắt sống" bác bỏ phép nhìn định vị đơn thuần (Cát Lái ngày 23/12/2026):**
   * Hai tàu `KYOTO EXPRESS` và `SYMEON P` cùng có lịch cập Cát Lái ngày **28/12/2026**.
   * Nếu chỉ nhìn định vị thời gian thực chiều 23/12: `KYOTO EXPRESS` ở **gần Cát Lái hơn** (908 hải lý), còn `SYMEON P` ở **xa hơn** (1.283 hải lý). Mắt thường hoặc công thức `Quãng đường / Vận tốc` chắc chắn kết luận tàu gần về trước, tàu xa có nguy cơ trễ.
   * **Thực tế ngược lại 100%:** `SYMEON P` chạy thẳng `17.3 knots` ghé nhanh Hồng Kông nên **về đúng hẹn 28/12**; còn `KYOTO EXPRESS` đang dính kẹt cầu phải **thả neo nằm chờ (`At anchor, 0.3 knots`) ngoài phao Thâm Quyến mất 2,5 ngày** mới được vào cầu Yantian làm hàng, nên **chắc chắn trễ sang 29–30/12**. Chỉ mô hình học được trạng thái hàng chờ vùng neo đậu và chuỗi chặng cảng mới bắt được điều này.
3. **Thông tin thuyền trưởng khai trên AIS chỉ là chặng kế tiếp & có "vùng mù" ngoài khơi:**
   * Trên sóng AIS, trường `Destination` và `ETA` do sĩ quan trên tàu nhập tay và **chỉ khai cho cảng ghé kế tiếp gần nhất** (ví dụ tàu đang ở Hoa Đông thì chỉ khai ETA tới Ningbo hoặc Yantian, hoàn toàn không có ETA của chặng sau về Cát Lái).
   * Ngoài ra, sóng AIS mặt đất miễn phí bị **mất tín hiệu 1–3 ngày khi tàu ra giữa Biển Đông** (ngoài tầm thu trạm bờ VHF), nếu không có thuật toán ngoại suy hành trình (*dead-reckoning*) hoặc dữ liệu vệ tinh thì nhìn bản đồ miễn phí sẽ tưởng tàu đang đứng yên một chỗ.
4. **Bài toán quy mô vận hành & đối chiếu hạn đóng hàng (Operational Scale):**
   * Một nhân viên OPS/XNK quản lý cùng lúc 50–300 lô hàng trên hàng chục con tàu khác nhau. Không ai có thể mỗi sáng mở bản đồ soi thủ công 40 chấm tàu, tự tra lộ trình từng tàu còn ghé mấy cảng, tự đếm mật độ tàu neo chờ ở Thượng Hải/Singapore rồi tự so tay với 50 mốc *Giờ cắt máng (Closing Time)* và *Ngày mở bãi (ERD)* trong file Excel.

---

### Câu hỏi 2: *"Chỉ cần gắn Apple AirTag (hoặc thiết bị GPS) vào thùng container là giải quyết được bài toán?"*
1. **Sai hoàn toàn thời điểm ra quyết định:** Thời điểm doanh nghiệp cần cảnh báo nhất là **3–5 ngày TRƯỚC KHI rút vỏ rỗng và đóng hàng** — lúc đó hàng vẫn đang nằm trong kho tại Bình Dương hay Cần Thơ, còn con tàu sắp vào đón hàng thì đang kẹt ở Trung Quốc. Không thể gắn AirTag của mình lên con tàu của hãng tàu đang ở nước ngoài.
2. **Bất khả thi về vật lý & chi phí:** AirTag không có GPS hay kết nối vệ tinh, chỉ phát Bluetooth tầm ngắn bắt ké iPhone đi ngang qua. Đặt trong container thép kín (lồng Faraday cản sóng), xếp chồng 7–8 tầng ngoài bãi cảng hoặc lênh đênh giữa đại dương không có sóng di động là **tắt ngúm 100%**. Còn thiết bị GPS vệ tinh chuyên dụng cho container có giá $50–$150/thiết bị và vướng bài toán thu hồi thiết bị khi xuất hàng một chiều đi Mỹ/Âu.
3. **Vẫn không dự báo được tắc nghẽn phía trước:** Giống như câu hỏi 1, cục định vị trên thùng hàng không thể biết cảng trung chuyển phía trước đang kẹt 40 tàu chờ cầu.

---

### Câu hỏi 3: *"Nếu xảy ra sự kiện bất ngờ như phong tỏa eo biển Hormuz hay xung đột Biển Đỏ (chưa từng có trong tập train) thì AI biết làm sao được?"*
1. **Ranh giới trung thực của AI:** Mô hình **không dự đoán sự kiện chính trị/quân sự** (không đoán khi nào eo biển bị chặn). Giá trị của AI bắt đầu **ngay sau khi sự kiện xảy ra**: báo chí chỉ đưa tin *"Eo biển bị chặn"*, nhưng không tờ báo nào tính được cho chủ hàng ở Việt Nam là cú sốc tận Trung Đông đó sẽ làm con tàu đón hàng ở Cát Lái tuần sau bị trễ cụ thể **2 ngày hay 7 ngày**.
2. **Ba cơ chế kỹ thuật giúp mô hình tự thích ứng mà không cần "đọc báo":**
   * **Bắt bất thường vật lý trực tiếp từ AIS:** Khi eo biển bị chặn, các tàu tại nút cổ chai đồng loạt giảm tốc/thả neo hoặc bẻ góc hải trình đi vòng (ví dụ vòng qua Mũi Hảo Vọng thêm ~3.500 hải lý) — lộ trình và quãng đường còn lại tự động cập nhật trên dữ liệu vị trí.
   * **Biến trạng thái động tại cảng trung chuyển (Real-time Port Queue):** Thực tế khủng hoảng Biển Đỏ cho thấy xung đột ở Trung Đông làm tàu về dồn cục gây **tắc nghẽn dây chuyền tại cảng Singapore**, từ đó mới làm trễ tàu feeder về Cát Lái. Vì mô hình dùng feature thời gian thực (*số tàu đang neo chờ & thời gian giải phóng cầu bến trong 24–72h gần nhất tại từng cảng*), ngay khi Singapore bắt đầu ùn ứ, mô hình tự động nâng độ trễ dự báo lên (mô hình học *cơ chế vật lý của hàng chờ*, không học thuộc lòng tên sự kiện).
   * **Khóa cạnh đồ thị (Graph Edge Masking) & Cảnh báo biên độ rủi ro (Out-of-Distribution):** Mỗi eo biển trên đồ thị hàng hải là một cạnh (edge); khi vận tốc qua cạnh tụt bất thường hoặc có cảnh báo hàng hải, hệ thống khóa cạnh đó để tính theo tuyến vòng và nới rộng khoảng phân vị rủi ro (**Quantile P50–P90**) kèm cờ *"Gián đoạn tuyến"* thay vì đưa ra một con số dự báo điểm thiếu tin cậy.

---

## 4. Phân tích Thị trường, Đối thủ & Định vị Sản phẩm (USP)

### Bối cảnh nỗi đau thực tế (Số liệu 2025–2026)
* Theo **Sea-Intelligence**, độ đúng giờ của tàu container toàn cầu rơi xuống **46,6% (10/2026)** — hơn một nửa số tàu đến trễ; riêng khu vực Châu Á có thời điểm tụt xuống **32,3%** (Thượng Hải 12,2%, Ninh Ba 16,9%).
* Thời gian trễ trung bình của các tàu đến muộn lên tới **6,3 – 6,8 ngày**.
* Chi phí phạt tại Cát Lái / Hải Phòng: Phí lưu cont tại bãi (**DEM**) $30–$100/ngày (cont khô 40') và **$80–$200+/ngày (cont lạnh 40', chưa kể tiền điện)**; phí lưu vỏ (**DET**) $15–$50/ngày; phí lưu bãi cảng 400k–1 triệu VNĐ/ngày; tại cảng Mỹ/Âu phí DEM/DET vọt lên $150–$400/ngày/cont.

### Bản đồ đối thủ & Khoảng trống
1. **ePort của cảng (Tân Cảng ePort, Gemadept Smart Port)** & **Web lịch tàu miễn phí (`shippingschedule.com.vn`, MarineTraffic free):** Thuần hiển thị thụ động theo lịch hãng tàu cập nhật muộn hoặc bắt người dùng tra cứu thủ công từng tàu.
2. **Các hãng phần mềm Logistics nội địa VN (Smartlog, EcoTruck, Abivin):** Rất mạnh về vận tải đường bộ (GPS xe đầu kéo, tối ưu tuyến VRP, ghép vỏ rỗng nội địa *MT-Match*), nhưng **chưa làm AI dự báo trễ tàu biển quốc tế** vì khác hẳn hạ tầng dữ liệu vệ tinh AIS toàn cầu và họ đang ưu tiên số hóa quy trình mặt đất trước → *Có thể trở thành đối tác tích hợp API*.
3. **Nền tảng Tracking đại trà quốc tế (ShipsGo, SeaRates — ~$1–$2/cont):** Đã có AI ETA cơ bản nhưng trọng tâm là theo dõi **sau khi hàng đã đóng và lên tàu (Post-departure)**, gửi email tiếng Anh chung chung, không giải bài toán nghiệp vụ trước khi hạ bãi tại cảng Việt Nam.
4. **Nền tảng Predictive Visibility cận Enterprise & Enterprise (`project44`, `FourKites` $50k–$200k/năm; `GoComet`, `Portcast Singapore` ~$15k–$50k/năm):**
   * *Bài học quan trọng từ **Portcast (Singapore)** (gọi $10M vốn, Series A $6.5M cuối 2024):* Portcast khởi đầu từ Predictive ETA nhưng phải mở rộng sang *Workflow xử lý ngoại lệ & Kiểm toán hóa đơn cước* và leo lên bán gói Enterprise tùy chỉnh (vắng bóng ở tệp doanh nghiệp nội địa VN). Điều này dạy rằng: **Con số dự báo ETA không thể đứng trơ trọi mà bắt buộc phải gắn chặt vào một quy trình chặn mất tiền cụ thể.**

### Khe hở định vị sắc nhất: "Pre-Gate-In & DEM/DET Guard" (3–5 ngày trước khi rút vỏ / hạ bãi)
* **Cơ chế nghiệp vụ cảng tạo ra giá trị thật (Đã kiểm chứng cả Quốc tế & Việt Nam):**
  * *Quốc tế (ERD Paradox — Nghịch lý Ngày mở bãi):* Cảng quy định **ERD (Earliest Return Date)** — ngày sớm nhất nhận container xuất. Khi tàu trễ, cảng lùi ERD nhưng hãng tàu báo muộn → chủ hàng đã lỡ rút vỏ rỗng khỏi depot (kích hoạt đồng hồ đếm phí **DET**) và kéo cont ra cảng bị **cổng cảng từ chối (Gate Rejection)**, mất tiền xe chạy rỗng 2 chiều + phí lưu moóc + phí lưu vỏ.
  * *Tại Việt Nam (Quy định thực tế của Tân Cảng – Cát Lái):* Với **Container lạnh (Reefer)**, cảng Cát Lái chỉ tiếp nhận hạ bãi chờ xuất **không quá 01 – 02 ngày trước ETA/ETB** (do giới hạn ổ cắm điện lạnh). Nếu tàu trễ 3–4 ngày mà doanh nghiệp miền Tây/Bình Dương trót rút vỏ lạnh và kéo hàng lên sớm theo lịch cũ, họ hoặc bị từ chối vào cổng, hoặc gánh nặng **phụ thu hạ bãi sớm + phí cắm điện lạnh theo ngày**.
* **Nguyên tắc hành động an toàn (Tránh bẫy *Port Omission / Tàu bỏ cảng chạy bù giờ*):**
  * Hệ thống **không bao giờ khuyên chủ hàng tự ý phớt lờ Closing Time** khi cảng chưa cập nhật hệ thống (vì tàu có thể đột ngột bỏ qua 1 cảng trung gian để chạy bù giờ về đúng lịch cũ).
  * Thay vào đó, hệ thống phát **Cảnh báo Độ lệch pha (Gap Alert)** sớm 3–5 ngày để chủ hàng thực hiện 2 hành động tự chủ 100%:
    1. **Tạm hoãn rút vỏ rỗng khỏi depot & giữ hàng trong kho lạnh nhà máy** (chưa kích hoạt phí DET, tiền điện kho nhà máy rẻ hơn nhiều bãi cảng).
    2. **Gọi ép Sales/OPS hãng tàu xác nhận sớm *Revised Closing Time*** (hoặc kiểm tra khả năng tàu bỏ cảng trung gian / đổi booking sang tàu khác kịp giờ giao hàng).

---

## 5. Kết quả Kiểm chứng Thực tế trên Dữ liệu Sống (Bài Test 1 — Cát Lái 23/12/2026)
Chạy script Node.js đối chiếu trực tiếp **16 tàu container độc lập** có lịch thương mại cập/rời **Cảng Cát Lái** trong cửa sổ 1–5 ngày tới (`24/12 – 28/12/2026`) với tín hiệu AIS thực tế lúc `16:00 ngày 23/12/2026`:

* **Kết quả tổng thể:** **7 / 16 tàu (~44%)** bị lệch pha thực tế từ **1,5 đến 5 ngày** mà lịch công bố trên cổng tra cứu vẫn chưa cập nhật kịp.
* **5 trường hợp "bắt sống" tiêu biểu:**
  1. `MAERSK PORT KLANG` *(CMA-CGM)*: Lịch rời Cát Lái **26/12**, nhưng chiều 23/12 vẫn đang ở bờ biển Trung Quốc (`30°N, 122°E`) hướng mũi **đi vào cảng Ninh Ba** (cách Cát Lái 1.543 hải lý) → Sớm nhất 29–30/12 mới tới (**trễ 3–4 ngày**).
  2. `YM CREDIBILITY` *(Yang Ming)*: Lịch cập Cát Lái **26/12**, nhưng đích AIS vẫn đang hướng về **Hong Kong** với `AIS ETA = 26/12` (còn cách Cát Lái 882 hải lý sau khi làm hàng ở HK) → **Trễ 3–4 ngày**.
  3. `CNC PUMA` *(CMA-CGM)*: Lịch rời Cát Lái **27/12**, nhưng đang chạy `7.9 knots` hướng về **Qingdao (Thanh Đảo)** với `AIS ETA = 25/12` (cách Cát Lái ~1.960 hải lý) → **Trễ 4–5 ngày**.
  4. `KYOTO EXPRESS` *(Wan Hai)*: Lịch cập Cát Lái **28/12**, nhưng đang **thả neo chờ cầu (`At anchor, 0.3 kn`) ngoài phao Thâm Quyến**, khai AIS tới rạng sáng **26/12** mới được vào cầu Yantian (kẹt neo 2,5 ngày) + làm hàng + 908 hải lý → **Trễ 1,5–2 ngày**.
  5. `CMA CGM ALHAMBRA` *(CNC)*: Lịch rời Cát Lái **28/12**, đang đứng yên (`Moored`) ở Hồng Kông và khai AIS tới **26/12** mới sang cập cảng Shekou + làm hàng + 882 hải lý → **Trễ 1,5–2 ngày**.
* **Bài học kỹ thuật thực tế rút ra khi xử lý dữ liệu AIS:**
  * Tàu `YM CELEBRITY` (lịch cập Cát Lái 24/12) rời Hồng Kông sáng 21/12 với vận tốc `16.9 knots` đi thẳng về Cát Lái, nhưng ra giữa Biển Đông bị mất sóng trạm thu AIS ven bờ suốt 46 tiếng. Bắt buộc phải có bước **ngoại suy hành trình (*dead-reckoning* từ dấu thời gian bản tin AIS cuối `posUtc`)** để không báo động giả (*False Positive*) với các tàu đang chạy thẳng ngoài vùng phủ sóng trạm bờ.

---

## 6. Định hướng Thiết kế Kỹ thuật cho Pet Project (Chi phí 0 đồng)

Vì chuyển về làm **Pet Project / Portfolio AI chuyên sâu**, mục tiêu là xây dựng một hệ thống gọn, sạch, có chiều sâu kỹ thuật thật sự và demo trực quan thuyết phục:

### A. Nguồn dữ liệu miễn phí & sạch
1. **Huấn luyện & Backtest lõi AI:**
   * **NOAA MarineCadastre (Mỹ):** Bộ dữ liệu lịch sử AIS mở, miễn phí, cực sạch và dày (tương đương độ chuẩn của BTS trong hàng không) — dùng để trích xuất sự kiện tàu vào vùng neo đậu (*Anchorage*), cập cầu (*Berth*), rời cảng (*Departure*) và dựng đồ thị chuỗi chuyến đi theo `IMO / MMSI`.
   * **Open-Meteo Marine / ERA5:** Dữ liệu thời tiết biển mở (sóng, gió, bão dọc hải trình).
2. **Chạy Demo Live (Tuyến Châu Á → Cát Lái / Hải Phòng hoặc Trans-Pacific):**
   * Kết hợp luồng **AISStream.io** (có gói WebSocket AIS miễn phí cho developer) + lịch tàu công khai tại cảng để hiển thị trực tiếp bảng **"Carrier ETA vs. AI Cascade ETA"** theo thời gian thực.

### B. Kiến trúc bài toán Machine Learning (Tránh bẫy Data Leakage)
* **Thiết kế tập dữ liệu theo lát cắt thời gian (Point-in-Time Snapshots):** Chụp trạng thái tại các mốc quyết định `T-7 ngày`, `T-5 ngày`, `T-3 ngày`, `T-1 ngày` trước giờ tàu dự kiến cập cảng đích. Tại thời điểm `T`, chỉ được phép dùng vị trí tàu, lịch sử các cảng đã qua và mật độ hàng chờ neo đậu tại các cảng tính đến đúng mốc `T`.
* **Nhóm Features cốt lõi tạo nên sức mạnh dự báo:**
  1. *Kinematics & Route features:* Quãng đường biển thực tế còn lại (theo luồng hàng hải ven bờ, không cắt qua đất liền), vận tốc hiện tại so với vận tốc trung bình của tàu đó, số cảng trung gian còn phải ghé trước khi tới đích, cờ vùng mù sóng AIS (*dead-reckoning*).
  2. *Real-time Port Congestion features (Linh hồn của Delay Cascade):* Số lượng tàu container đang nằm trong đa giác vùng neo đậu (*anchorage polygon*) của từng cảng trung gian sắp ghé, thời gian chờ neo trung bình (*median waiting time*) và thời gian làm hàng tại cầu (*berth turnaround time*) của cảng đó trong 24h / 72h / 7 ngày gần nhất.
  3. *Vessel & Carrier behavior features:* Khả năng chạy bù giờ (*speed-up buffer*) hoặc tần suất bỏ cảng trung gian (*port omission rate*) lịch sử của hãng tàu/tuyến dịch vụ đó.
  4. *Marine Weather features:* Sức gió và độ cao sóng dự báo trên các đoạn hải trình sắp đi qua.
* **Lộ trình Mô hình & Đầu ra:**
  * *Bước 1 (Strong Tabular Baseline):* **LightGBM / CatBoost** huấn luyện với hàm loss phân vị (**Quantile Regression: P10, P50, P90**) để xuất ra khoảng tin cậy thực tế (ví dụ: *"Dự kiến trễ 2,5 – 4,0 ngày, xác suất trễ > 48h là 84%"*) thay vì chỉ 1 con số điểm cứng nhắc.
  * *Bước 2 (Thử nghiệm nâng cao):* **Temporal Graph Network** (Node = Cảng & Tàu, Edge = Hành trình ghé cảng động theo thời gian) để so sánh sòng phẳng xem đồ thị thời gian có thắng được GBDT trong các đợt tắc nghẽn dây chuyền diện rộng hay không.
* **Giao diện Demo ăn điểm (Explainable Domino Timeline):**
  * Không chỉ hiện con số ETA, mà vẽ rõ **chuỗi domino giải thích lý do** để người xem hiểu ngay tại sao "có định vị rồi vẫn cần AI":
    `[Đang neo ngoài Yantian: +58h chờ cầu do 34 tàu xếp hàng] → [Làm hàng Yantian: +18h] → [Hành trình biển Yantian → Vũng Tàu 908 NM: +59h] → [Hoa tiêu sông Lòng Tàu: +4.5h] ⇒ Dự báo cập Cát Lái: 30/12 (Trễ +2 ngày so với lịch hãng tàu 28/12)`.

### C. Thước đo Đánh giá (Evaluation Benchmarks)
So sánh mô hình AI trên tập test chia chặt theo thời gian với **2 mức Baseline bắt buộc**:
1. *Baseline 1 (Industry Static):* Lịch ETA công bố của hãng tàu / cổng thông tin cảng.
2. *Baseline 2 (Naive GPS/Kinematics — đại diện cho lập luận "chỉ cần gắn định vị tàu"):* `Quãng đường biển còn lại / Vận tốc trung bình` mà không tính hàng chờ tắc nghẽn ở chuỗi cảng trung gian.
* **Metrics:** Sai số tuyệt đối trung bình (**MAE** tính bằng giờ ở từng mốc `T-7d, T-5d, T-3d`), độ chuẩn của khoảng phân vị (**Pinball Loss / Coverage P10–P90**), và chất lượng phát hiện sớm các ca trễ nặng > 24h / > 48h (**PR-AUC, Precision, Recall**).
