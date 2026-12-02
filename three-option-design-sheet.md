# Three-Option Design Sheet · Case 5: Gom việc từ ghi chú

> Mục 1 đến 3 (nguồn Parking Lot, Comparison Contract, Distance Check) đã được cả nhóm chốt ở Chặng 2. Mục 4 (Human–AI Design Pass, Gate 3) đã được cả nhóm chốt ở Chặng 3.

## 1. Hypothesis Problem làm điểm tựa

Xem [README mục 2](README.md#2-hypothesis-problem). Cả 3 option cùng giải đúng bài toán này, cho cùng một người dùng, trong cùng một tình huống.

## 1b. Nguồn từ Solution Parking Lot ngày 17

Cả 3 option lấy từ Parking Lot ngày 17 (README repo ngày 17, mục 2), không nghĩ thêm ý tưởng mới:

| Option | Ý tưởng gốc trong Parking Lot ngày 17 | Điều chỉnh |
| :--- | :--- | :--- |
| A: Tự đánh dấu khi ghi | #2 "Gắn nhãn nhanh 'Việc cần làm' + 'Hôm nay / Tuần này' ngay lúc ghi" (không AI) | Giữ người dùng làm chính, thêm nút hỏi AI gợi ý hạn khi cần |
| B: Cuối ngày rà cùng AI | #3 "Nhắc cố định cuối ngày để tự lướt ghi chú mới nhất và giữ lại việc cần làm" (không AI) | Thêm AI soạn nháp danh sách để người dùng duyệt |
| C: AI tự gom và nhắc | #1 "Mỗi tối tự quét ghi chú, nhận ra việc cần làm, đoán hạn, gom danh sách, đặt nhắc" (AI) | Giữ nguyên, thêm xem lại, sửa và hoàn tác |

Option A là hướng người dùng nắm toàn quyền (user-led), đáp ứng yêu cầu phải có ít nhất một hướng như vậy.

## 2. Comparison Contract

### 2.1. 70% giữ nguyên cho cả A, B, C

| Thành phần | Quyết định chung |
| :--- | :--- |
| Target User | Sinh viên hay ghi vội việc cần làm vào chỗ tiện nhất (ảnh chụp, note, ghi âm) khi đang bận |
| Situation | Tối thứ Tư 2/12, cuối một ngày học và làm dự án. Trong ngày đã ghi vội 7 ghi chú đủ loại, trong đó có việc do nhóm trưởng và mentor giao |
| Task | Từ các ghi chú trong ngày, tạo được danh sách những việc cần làm, mỗi việc có hạn |
| Desired Outcome | Không sót việc nào có hạn; ghi chú không phải việc (mua đồ, link để đọc, ý tưởng vu vơ) không lọt vào danh sách; biết rõ việc nào chưa có hạn |
| Content / Data Fixture | Cùng một bộ 7 ghi chú mẫu trong `prototype/fixture.js` (bảng dưới) |

**Bộ dữ liệu mẫu dùng chung (7 ghi chú trong ngày 2/12):**

| # | Giờ | Định dạng | Nội dung | Là việc cần làm? | Hạn |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | 08:40 | Ảnh chụp tin nhắn nhóm | Nhóm trưởng: "Sửa lại giao diện trang đăng nhập cho chạy được trên điện thoại nhé, thứ 6 demo với thầy" | Có, người khác giao | Thứ Sáu 4/12 |
| 2 | 10:15 | Note chữ | "Mentor góp ý spec: tách thành 2 phần, thêm ví dụ input/output. Gửi lại trước buổi mentoring thứ Hai" | Có, người khác giao | Thứ Hai 7/12 |
| 3 | 12:30 | Ghi âm 0:18 | "Nhớ đóng tiền ký túc xá trước ngày 5, trễ là bị phạt 50 nghìn" | Có | 5/12 |
| 4 | 14:05 | Note chữ | "Sữa, trứng, mì gói" | Không, danh sách mua đồ | |
| 5 | 15:20 | Link tự gửi | "Bài: 10 cách đọc tài liệu kỹ thuật nhanh hơn" | Không, để đọc sau | |
| 6 | 16:45 | Ảnh chụp bảng lớp | "Bài tập chương 3: câu 2, 5, 7. Nộp trên LMS" | Có | Không ghi hạn (AI phải báo không chắc) |
| 7 | 21:10 | Note chữ | "Ý tưởng: app nhắc uống nước theo giờ học" | Không, ý tưởng vu vơ | |

Ghi chú 1 và 2 dựa trên chuyện P3 kể ở ngày 17 (việc nhóm trưởng giao, góp ý của mentor). Ghi chú 4, 5, 7 là loại ghi chú kiến thức hoặc vu vơ mà P1, P2 kể, dùng để kiểm tra việc lọc nhiễu.

**Kết quả AI dựng sẵn (canned output, dùng chung cho B và C):** AI nhận đúng 4 việc (#1, #2, #3, #6), nhưng **cố ý sai 2 chỗ** để kiểm tra người dùng có phát hiện và sửa không:
- Đưa nhầm #4 (mua đồ) vào danh sách, độ tự tin thấp.
- #6 không có hạn: AI ghi "Chưa rõ hạn" và cảnh báo người dùng kiểm tra.

### 2.2. 30% khác nhau giữa A, B, C

| Tiêu chí | Option A: Tự đánh dấu khi ghi | Option B: Cuối ngày rà cùng AI | Option C: AI tự gom và nhắc |
| :--- | :--- | :--- | :--- |
| Solution Mechanism | Người dùng tự phân loại: đánh dấu ghi chú nào là việc và chọn hạn | AI soạn danh sách nháp khi được gọi; người dùng duyệt từng mục trước khi lưu | AI tự quét mỗi tối, tự tạo danh sách và đặt nhắc; người dùng xem lại sau |
| User Action | Đánh dấu từng ghi chú là việc, chọn hạn; có thể bấm hỏi AI gợi ý hạn | Bấm "Rà việc hôm nay", xem từng mục kèm ghi chú gốc, chọn Giữ, Sửa hoặc Bỏ, rồi bấm Lưu | Mở thông báo, xem danh sách đã tạo, sửa hoặc bỏ mục sai, hoặc hoàn tác toàn bộ |
| AI Action | Chỉ gợi ý hạn cho một ghi chú khi được hỏi; không tự phân loại | Đọc 7 ghi chú, đề xuất danh sách việc kèm hạn, trích dẫn nguồn và độ tự tin; không lưu gì khi chưa được duyệt | Đọc 7 ghi chú, tự tạo danh sách, tự đặt nhắc, gửi thông báo kèm nguồn |
| Trigger | Người dùng chủ động, ngay lúc xem ghi chú | Người dùng bấm nút | AI tự chạy lúc 21:30 |
| Primary Trade-off | Chắc chắn đúng ý người dùng, nhưng tốn công và phụ thuộc người dùng tự nhớ đánh dấu | Cân bằng giữa công sức và kiểm soát, nhưng người dùng phải nhớ bấm rà | Không tốn công, không phụ thuộc trí nhớ, nhưng AI có thể đưa nhầm hoặc bỏ sót việc và người dùng ít kiểm soát |

## 3. Distance Check

- **A khác B ở chỗ:** ở A, người dùng tự quyết định ghi chú nào là việc và AI không đoán. Ở B, AI đoán trước toàn bộ danh sách, người dùng chỉ duyệt kết quả của AI.
- **B khác C ở chỗ:** ở B, không có gì được lưu hay nhắc khi người dùng chưa bấm gọi và chưa duyệt. Ở C, AI tự chạy, tự lưu và tự đặt nhắc trước, người dùng kiểm tra sau.
- **A khác C ở chỗ:** A phụ thuộc vào việc người dùng tự nhớ phân loại. C không cần người dùng làm gì nhưng chuyển rủi ro sang việc AI nhận sai hoặc bỏ sót.

## 4. Human–AI Design Pass

### 4.1. Điểm tương tác then chốt (chung cho cả 3 option)

**Khoảnh khắc biến 7 ghi chú trong ngày thành danh sách việc có hạn**, và người dùng quyết định danh sách đó có đúng không.

### 4.2. Human–AI Decision Table

*(Mỗi người điền cột option của mình, cả nhóm đã rà và chốt ở Chặng 3.)*

| Trụ cột | Option A (Thịnh) | Option B (Văn) | Option C (Bảo) |
| :--- | :--- | :--- | :--- |
| 1. Expectation: người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Mỗi ghi chú có nút **Đánh dấu là việc**. Sau khi đánh dấu, người dùng thấy ô hạn và nút **Gợi ý hạn** của ghi chú đó. Hạn có thể để trống nếu chưa rõ. | Trên màn hình ghi chú, ngay trên nút **Rà việc hôm nay** có một dòng: "AI đọc 7 ghi chú hôm nay và soạn nháp danh sách việc. AI có thể nhầm hoặc sót. Chưa có gì được lưu cho tới khi bạn bấm Lưu." Màn hình rà có tiêu đề **Bản nháp của AI**. | Lúc bật chế độ, màn hình nói rõ: "Mỗi tối 21:30, AI đọc ghi chú chữ, ảnh và ghi âm trong ngày để tạo việc và đặt nhắc. AI có thể nhận nhầm hoặc bỏ sót, hãy xem lại." Thông báo 21:30 ghi "Đã tạo 5 việc từ 7 ghi chú, 2 mục cần bạn xem". Danh sách gắn nhãn "Do AI tạo tự động" để người dùng không tưởng đó là việc mình tự nhập |
| 2. Role & Agency: AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Don't Act** ở bước phân loại và đặt hạn. Người dùng tự chọn việc và hạn. AI chỉ trả lời khi người dùng bấm **Gợi ý hạn** cho một ghi chú. Ngày gợi ý chỉ được điền khi người dùng chọn áp dụng. | **Ask.** AI soạn nháp danh sách kèm hạn, người dùng duyệt từng mục rồi mới lưu. AI không lưu và không đặt nhắc khi chưa được duyệt. Lý do: bỏ sót hoặc nhầm việc do người khác giao làm trễ hạn và ảnh hưởng người giao, nên người dùng phải là người quyết định cuối. Người dùng chủ động gọi AI và quyết định mục nào là việc, hạn nào là đúng. | **Act:** AI tự tạo việc và tự đặt nhắc cho việc có hạn rõ, không chờ duyệt, vì bỏ sót việc được giao gây hại lớn hơn một nhắc nhầm (P3 ngày 17). **Ask:** việc chưa rõ hạn vẫn được tạo nhưng không đặt nhắc, chờ người dùng đặt hạn. **Don't Act:** không sửa hay xoá ghi chú gốc, không gửi gì cho người khác. **Cái giá khi sai:** đưa nhầm ghi chú vu vơ thì dễ thấy và dễ bỏ; bỏ sót việc thì khó thấy vì việc không hiện ra, nên cần mục "Ghi chú AI bỏ qua" (trụ cột 3) |
| 3. Evidence: căn cứ trích dẫn và độ bất định được hiển thị ra sao? | Gợi ý nằm ngay dưới ghi chú và trích đoạn làm căn cứ. Nếu nguồn thiếu hạn, AI nói rõ chưa thấy hạn. Với bài tập chương 3, AI chỉ nơi kiểm tra là LMS. Màn hình **Danh sách việc** hiển thị nguyên văn ghi chú, cho mở thông tin nguồn và hiện **Chưa rõ hạn** khi ô hạn trống. | Mỗi mục có trích đoạn ghi chú gốc, bấm vào để mở đúng ghi chú. Mỗi mục có nhãn **Độ tự tin: cao / trung bình / thấp**. Mục độ tự tin thấp (ghi chú mua đồ) có viền vàng. Bài tập chương 3 hiện cảnh báo vàng **Chưa rõ hạn, bạn đặt hạn giúp**. Cuối màn hình có mục **Ghi chú AI bỏ qua**, mỗi ghi chú kèm lý do, để người dùng kiểm tra AI có bỏ sót không. | Mỗi việc hiện ghi chú gốc (giờ ghi, loại ghi chú, trích nội dung), bấm để xem đầy đủ. Nhãn độ tự tin Cao / Trung bình / Thấp; mục Thấp có viền vàng (ví dụ "Sữa, trứng, mì gói"). Việc không có hạn hiện "Chưa rõ hạn, bạn đặt hạn giúp" thay vì tự đoán (bài tập chương 3). Cuối danh sách có mục "Ghi chú AI bỏ qua" kèm lý do ngắn (ví dụ "link để đọc"), để người dùng tự kiểm tra AI có bỏ sót không |
| 4. Control & Recovery: người dùng sửa, hoàn tác, dừng và phục hồi khi AI sai bằng cách nào? | Từ **Danh sách việc**, bấm **Sửa hạn** để quay về ô hạn của đúng ghi chú hoặc bấm **Bỏ đánh dấu** để bỏ mục ngay. Có thể bỏ qua gợi ý, chọn ngày khác hoặc **Xóa hạn**. Nếu bỏ nhầm, quay lại ghi chú để đánh dấu và chọn hạn lại. Nút **Làm lại từ đầu** đưa về màn hình ghi chú với danh sách việc trống. | Preview: toàn bộ danh sách là bản nháp. Mỗi mục có **Giữ / Sửa / Bỏ**, sửa tên và hạn ngay tại chỗ. Bỏ nhầm thì có **Hoàn tác** ngay trên thẻ. Ghi chú AI bỏ qua có nút **Thêm thành việc** để thêm việc AI sót. Nút **Dừng rà** thoát mà không lưu gì. Sau khi lưu vẫn sửa hoặc xoá được trong Danh sách việc. Nếu AI sai hoàn toàn: bấm Dừng rà, 7 ghi chú gốc vẫn nguyên, người dùng tự lập danh sách bằng tay. | Mỗi việc có **Sửa** (tên, hạn, giờ nhắc) và **Bỏ**, bỏ xong hiện **Hoàn tác** ngay. Trong "Ghi chú AI bỏ qua" có nút **Thêm thành việc** để cứu việc bị bỏ sót. **Hoàn tác tất cả** xoá toàn bộ việc và nhắc AI tạo tối nay. Công tắc **Tự quét mỗi tối** để dừng hẳn, và chọn nguồn AI được đọc (bỏ ảnh hoặc ghi âm nếu không muốn). Ghi chú gốc luôn giữ nguyên, nên tắt AI hoặc hoàn tác thì người dùng vẫn tự làm tay được |

**Cái giá khi AI sai (chung):** bỏ sót việc do người khác giao thì người dùng trễ hạn và ảnh hưởng tới người giao (như P3 ở ngày 17). Đưa nhầm ghi chú vu vơ vào danh sách thì danh sách nhiễu, người dùng mất niềm tin. Lỗi bỏ sót khó nhìn thấy hơn lỗi đưa nhầm.

**Dữ liệu và quyền riêng tư:** AI đọc toàn bộ ghi chú cá nhân, kể cả ảnh và ghi âm. Option nào cho AI đọc tự động (C) cần nói rõ điều này và cho phép tắt.

**Phản hồi:** prototype không có nút Thích / Không thích và AI không học từ thao tác sửa hay bỏ của người dùng. Mọi thao tác chỉ có tác dụng trong phiên hiện tại.

### 4.3. Gate 3: Human Control

| Điều kiện | A | B | C |
| :--- | :--- | :--- | :--- |
| Rõ người làm gì, AI làm gì | Người phân loại và đặt hạn, AI chỉ gợi ý hạn khi được hỏi | AI soạn nháp, người duyệt và lưu | AI tạo việc và đặt nhắc, người kiểm tra sau |
| Mức tự chủ tương xứng rủi ro | Don't Act: thấp nhất | Ask: không lưu gì khi chưa duyệt | Act, nhưng không đặt nhắc cho việc chưa rõ hạn và hoàn tác được toàn bộ |
| Có đường sửa và phục hồi | Sửa hạn, Bỏ đánh dấu, Làm lại từ đầu | Sửa, Bỏ, Hoàn tác, Dừng rà, Thêm thành việc | Sửa, Bỏ, Hoàn tác, Hoàn tác tất cả, tắt tự quét |

Cả 3 option qua Gate 3. Option C rủi ro cao nhất (AI tự hành động trước khi người dùng xem), nên Chặng 6 cần quan sát kỹ tester có phát hiện mục sai và có dùng Hoàn tác không.
