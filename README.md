# K5-Track1-Day19-VuVaDo

Danh sách thành viên: xem [TEAM.md](TEAM.md). Repo ngày 17: https://github.com/zannngyn/K5-Track1-Day17-VuVaDo

> Trạng thái: mục 2 (Hypothesis Problem) và mục 3 (3 option) đã được cả nhóm chốt ở Chặng 1 và Chặng 2. Mục 4, 5, 6 điền sau khi dựng prototype và test.

## 1. Case của nhóm

Case 5, Ghi chú: Gom việc từ ghi chú. Giữ nguyên case từ ngày 17.

## 2. Hypothesis Problem

> **Khi** nhận một việc cần làm lúc đang bận, nhất là việc do người khác giao (nhóm trưởng, mentor, giảng viên), **sinh viên hay ghi vội vào chỗ tiện nhất** (ảnh chụp, note điện thoại, ghi âm, tin tự gửi) **gặp khó khi** tìm lại và làm đúng hạn việc đó, **bởi vì** việc cần làm nằm lẫn ở nhiều nơi với ghi chú thường và họ không có thời điểm rà lại cố định, **dẫn đến** chỉ nhớ ra khi bị người khác nhắc, trễ hạn và ảnh hưởng tới người giao việc.

| Thành tố | Nội dung |
| :--- | :--- |
| Situation | Nhận một việc cần làm lúc đang bận, nhất là việc do người khác giao |
| User | Sinh viên hay ghi vội vào chỗ tiện nhất |
| Job | Tìm lại và làm đúng hạn việc đã ghi |
| Barrier | Việc nằm lẫn ở nhiều nơi với ghi chú thường; không có thời điểm rà lại cố định |
| Consequence | Chỉ nhớ ra khi bị nhắc, trễ hạn, ảnh hưởng người giao việc |

**Bằng chứng từ ngày 17** (trích từ [insight-summary.md](insight-summary.md)):
- **Insight 1:** pain rõ nhất nằm ở việc do người khác giao. P3 quên việc nhóm trưởng giao, "Phải vài ngày sau nhóm trưởng nhắc mình, mình mới nhớ ra" (03:21), và bị mắng (03:31).
- **Insight 2:** không ai có thời điểm rà lại cố định. P1 mở lại khi rảnh (03:01), P3 mở khi "đột nhiên nhớ ra" (03:57).
- **Insight 3:** người dùng ưu tiên ghi nhanh hơn tìm dễ. P3 lưu ở ít nhất 3 nơi và tìm lại "tầm 10 đến 15 phút" (02:28).

**Bằng chứng ngược chiều, nhóm giữ lại:** P1 và P2 kể về ghi chú kiến thức (bài để đọc, ý bài học), quên cũng không có hậu quả. Vì vậy giả thuyết được thu hẹp về **việc cần làm**, không phải mọi loại ghi chú. Ngày 17 mới có 1/3 người ủng hộ trực tiếp, nên đây vẫn là giả thuyết, chưa được chứng minh.

**Ẩn số then chốt buổi test cần trả lời:**
1. Người dùng muốn AI tự làm tới mức nào: tự đánh dấu việc, để AI soạn nháp rồi duyệt, hay để AI tự quét và tự nhắc?
2. Khi AI rút việc từ ghi chú, người dùng có kiểm tra nguồn và sửa chỗ AI sai không, hay tin luôn?

## 3. Three Solution Options

Insight tổng hợp ngày 17: [insight-summary.md](insight-summary.md).

Chi tiết cơ chế, Comparison Contract, Distance Check và Human–AI Decision Table: [three-option-design-sheet.md](three-option-design-sheet.md). Link prototype: [prototype-link.md](prototype-link.md).

| | Option A: Tự đánh dấu khi ghi | Option B: Cuối ngày rà cùng AI | Option C: AI tự gom và nhắc |
| :--- | :--- | :--- | :--- |
| Mức tự trị | Thấp (user-led) | Trung bình (co-creation) | Cao (AI-initiated, có review) |
| Cơ chế | Người dùng tự đánh dấu ghi chú nào là việc và tự chọn hạn. AI chỉ gợi ý hạn khi người dùng bấm hỏi | Người dùng bấm "Rà việc hôm nay". AI soạn danh sách nháp kèm trích dẫn ghi chú gốc, người dùng duyệt, sửa hoặc bỏ từng mục rồi mới lưu | Mỗi tối AI tự quét ghi chú, tự tạo danh sách việc và đặt nhắc. Người dùng nhận thông báo, xem lại, sửa hoặc hoàn tác |
| Phụ trách dựng | Đinh Lê Thịnh | Nguyễn Thế Văn | Lê Quân Bảo |

## 4. Đóng góp của từng thành viên

*(Mỗi người tự viết đoạn của mình: option phụ trách, phần đóng góp vào Human–AI Decision Table, việc hỗ trợ đồng đội.)*

### Nguyễn Thế Văn (2A202603474)

**Option phụ trách:** Option B, Cuối ngày rà cùng AI (mức tự trị trung bình, co-creation).

**Đóng góp vào Human–AI Decision Table:** Điền cột Option B và soạn mục Gate 3 (Human Control) trong [three-option-design-sheet.md](three-option-design-sheet.md). Chọn **Ask** ở thời điểm then chốt: AI chỉ soạn bản nháp khi người dùng bấm "Rà việc hôm nay", tuyệt đối không lưu hay đặt nhắc trước khi duyệt. Dựng cơ chế kiểm chứng và kiểm soát gồm: duyệt từng thẻ (Giữ / Sửa / Bỏ), hoàn tác ngay khi vừa bỏ, quay lại thẻ trước, đổi quyết định ở màn Tổng kết, mục "Ghi chú AI bỏ qua" kèm nút "Thêm thành việc", và nút "Dừng rà" để thoát mà không lưu gì.

**Hỗ trợ đồng đội / phần dùng chung:** Mở rộng design system trong `prototype/common.css` và dựng trang `prototype/design-system.html` (token màu, chữ Hanken Grotesk, `.chip`, `.field`, `.kbd`, `.icon-tile`). Áp dụng bố cục trang chủ theo thiết kế Figma cho khung dùng chung (`common.css`, `common.js`) để A, B, C cùng sử dụng trước khi hoàn thiện khung iOS.

### Đinh Lê Thịnh (2A202603953)

**Option phụ trách:** Option A, Tự đánh dấu khi ghi. Mình dựng luồng đánh dấu ghi chú thành việc, đặt hoặc sửa hạn và xem danh sách việc kèm ghi chú gốc. Người dùng có thể bỏ đánh dấu hoặc để trống hạn nếu chưa rõ.

**Đóng góp vào Human–AI Decision Table:** Mình phụ trách cột Option A và chọn **Don't Act** ở bước phân loại và đặt hạn: AI chỉ gợi ý khi người dùng bấm hỏi, trích đoạn ghi chú làm căn cứ và không tự điền ngày. Nếu nguồn không nêu hạn, AI báo chưa rõ thay vì đoán.

**Phối hợp với nhóm và kiểm thử:** Điều phối phiên thử cả ba option với P2 và ghi lại kết quả trong [phiếu kiểm thử P2](prototype-feedback-2A202603953.md).

### Lê Quân Bảo (2A202603888)

**Option phụ trách:** Option C, AI tự gom và nhắc (mức tự trị cao).

**Đóng góp vào Human–AI Decision Table:** Điền cột Option C. Vì C cho AI tự hành động nhiều nhất, chọn **Act** cho việc có hạn rõ (tự tạo việc và đặt nhắc) nhưng **Ask** với việc chưa rõ hạn (vẫn tạo, không đặt nhắc), và **Don't Act** với ghi chú gốc. Lỗi bỏ sót là lỗi khó nhìn thấy nhất, cũng là lỗi P3 gặp ở ngày 17, nên thêm mục **"Ghi chú AI bỏ qua"** kèm nút "Thêm thành việc". Phần kiểm soát làm mạnh nhất trong 3 option: Sửa, Bỏ có hoàn tác, "Hoàn tác tất cả", công tắc tắt tự quét và chọn nguồn AI được đọc.

**Phần làm chung:** tạo repo và khung bài, soạn bản nháp giả thuyết vấn đề, Insight Summary từ 3 Interview Record ngày 17, mô tả 3 option, Comparison Contract và Distance Check để nhóm rà và chốt ở Chặng 1–3. Dựng bộ 7 ghi chú mẫu cùng kết quả AI dựng sẵn có 2 lỗi cố ý để kiểm tra người dùng có phát hiện và sửa không, soạn kịch bản test (có thêm bước xin ghi âm) và bật GitHub Pages để tester mở prototype bằng link.

**Hỗ trợ đồng đội:** dựng khung prototype dùng chung và template để Thịnh và Văn dựng Option A, B trên cùng dữ liệu và giao diện. Đề nghị làm lại giao diện theo một design system có sẵn (shadcn/ui) để 3 option nhìn thống nhất, khôi phục cột C trong bảng 4 trụ cột khi bị mất lúc merge, và bấm thử chéo Option A, B ở Chặng 4. Làm lại khung prototype dùng chung theo dạng điện thoại thật (kiểu iOS), thêm lịch chọn ngày và giờ cho ô hạn ở Option B, C, và chỉnh Option A cho khớp khung chung.

## 5. Dữ liệu kiểm thử và bài học

### Tóm tắt từng phiên test
- Phiên của Văn với P1: xem [prototype-feedback-2A202603474.md](prototype-feedback-2A202603474.md)
  - **Tóm tắt (Văn với P1 — phiên giả lập theo hồ sơ ngày 17, thứ tự B C A):** P1 hoàn thành nhiệm vụ ở cả 3 option. Ở B và C, P1 không mở ghi chú gốc ở các thẻ độ tự tin cao và lướt qua mục "Ghi chú AI bỏ qua", chỉ dừng lại sửa bài tập chương 3 ("Chưa rõ hạn") và bỏ thẻ mua đồ (viền vàng). Ở A, P1 quên đặt hạn cho ghi chú ghi âm 12:30 đến khi sang Danh sách việc mới quay lại sửa, và thấy mất nhiều thao tác. P1 chọn **Option C** vì ít thao tác và không phải tự nhớ mở app rà mỗi tối, nhưng lấn cấn việc AI tự đặt giờ nhắc 20:00 mà chưa hỏi trước ("Mình muốn tự xác nhận lại giờ nhắc trước khi nó bật chuông").
- Phiên của Thịnh với P2: xem [prototype-feedback-2A202603953.md](prototype-feedback-2A202603953.md)
- Phiên của Bảo với P3: xem [prototype-feedback-2A202603888.md](prototype-feedback-2A202603888.md)
  - **Tóm tắt (Bảo với P3, thứ tự C → A → B):** P3 hoàn thành nhiệm vụ ở cả 3 option. Ở C và B, P3 phát hiện và bỏ ghi chú mua đồ bị đưa nhầm (dừng lại khi thấy viền vàng) và tự đặt hạn cho bài tập chương 3, nhưng không mở ghi chú gốc ở các thẻ độ tự tin cao và không xem mục "Ghi chú AI bỏ qua". Ở A, P3 tự bỏ sót việc đóng tiền ký túc xá trong ghi chú ghi âm và lúng túng với ô chọn ngày. P3 chọn **Option C**: "C tiện nhất, nó tự nhắc luôn, mình hay quên mở lại lắm", nhưng vẫn lo AI bỏ sót việc nhóm trưởng giao. Đề xuất từ phiên này: đưa thông tin "AI bỏ qua 2 ghi chú" lên thông báo và đầu danh sách.

### Tổng hợp 3 phiên, Next Change, Still Unproven
Xem [group-feedback-synthesis.md](group-feedback-synthesis.md).

## 6. AI Support Log

Chi tiết xem [ai-support-log.md](ai-support-log.md) (17 dòng log, dùng Claude, Codex và Gemini).

- **Chặng 1–3 (nháp phân tích & thiết kế):** Nhóm dùng AI soạn bản nháp 5 thành tố giả thuyết, Insight Summary từ 3 Interview Record ngày 17, Comparison Contract, Distance Check và 4 trụ cột Human–AI Decision Table cho cả 3 option; cả nhóm cùng rà và chốt nội dung.
- **Chặng 4–5 (dựng prototype & kịch bản test):** Dùng AI sinh dữ liệu 7 ghi chú mẫu (có 2 lỗi cố ý), dựng khung HTML/CSS/JS dùng chung (từ bản đầu, qua Figma layout của Văn, đến shadcn/ui và khung iOS + lịch chọn ngày/giờ của Bảo), dựng riêng tương tác Option A/B/C và hoàn thiện kịch bản test `test-script.md`.
- **Chặng 6 (kiểm thử):** Không dùng AI bịa dữ liệu test thật; ghi nhận minh bạch các phiên giả lập bắt buộc khi không liên lạc được tester ngày 17 (P3 của Bảo và P1 của Văn, đều có sự cho phép của giảng viên và TA). Phiên của Thịnh với P2 là phiên người thật; nhóm đã đối chiếu đủ 3 phiên trong `group-feedback-synthesis.md`.
