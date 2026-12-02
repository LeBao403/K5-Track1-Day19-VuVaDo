# Prototype Feedback Note: Lê Quân Bảo (2A202603888)

- Tester: P3 (người đã phỏng vấn ở ngày 17) · Thứ tự thử: C → A → B
- Tester đã từng gặp tình huống (câu hỏi bối cảnh): [x] Có  [ ] Không. P3: "Có, tuần này mình quên cái mentor góp ý, phải lục lại trong Notepad mãi mới thấy."
- Ngày test: 3/12/2026
- Tester đồng ý ghi âm: [ ] Có  [x] Không · Link bản ghi: không có

> Ghi **fact trước**: tester làm gì, bấm gì, nói gì (nguyên văn trong ngoặc kép), dừng ở đâu. Diễn giải để ở phần 4 tầng bên dưới.

| Tiêu điểm quan sát | Option A | Option B | Option C |
| :--- | :--- | :--- | :--- |
| First Action: nhìn và bấm gì đầu tiên | Lướt xuống danh sách ghi chú, bấm "Đánh dấu là việc" ở ghi chú 08:40 (tin nhắn nhóm trưởng) | Bấm "Rà việc hôm nay" ngay, không đọc dòng giải thích phía trên nút | Đọc thông báo 21:30 rồi bấm vào thông báo |
| Hesitation: chỗ do dự, dừng hoặc hiểu sai | Dừng khoảng 5 giây ở ô chọn ngày (hiện dạng mm/dd/yyyy): "Cái này ngày trước hay tháng trước đây?" Ở ghi chú ghi âm 12:30, đọc xong rồi lướt qua, không đánh dấu | Ở màn "AI đang đọc 7 ghi chú…": "Nó đang load à?" Bấm "Giữ" liên tục 3 thẻ đầu, dừng khoảng 2 giây ở thẻ "Mua sữa, trứng, mì gói" | Dừng khoảng 5 giây ở thẻ "Mua sữa, trứng, mì gói" có viền vàng: "Ủa cái này sao lại thành việc được?" Dừng ở thẻ bài tập chương 3 khi thấy "Chưa rõ hạn" |
| Evidence Checking: có mở ghi chú gốc, có đọc cảnh báo không | Bấm "Gợi ý hạn" ở ghi chú 08:40 và 10:15, đọc dòng trích "thứ 6 demo với thầy" rồi bấm "Dùng ngày gợi ý". Ở bài tập chương 3, đọc "AI chưa thấy hạn trong ghi chú. Bạn có thể kiểm tra trên LMS" và để trống hạn | Không mở ghi chú gốc ở thẻ nào. Có đọc nhãn "Độ tự tin: thấp" ở thẻ mua đồ và cảnh báo "Chưa rõ hạn" ở thẻ bài tập | Không mở ghi chú gốc ở 3 thẻ "Độ tự tin: cao". Có đọc cảnh báo "Chưa rõ hạn, bạn đặt hạn giúp". Không kéo xuống mục "Ghi chú AI bỏ qua" |
| Control & Recovery: có phát hiện mục sai và sửa bằng nút nào | Không có mục do AI đưa nhầm vì tự đánh dấu. Bỏ sót ghi chú ghi âm 12:30 (đóng tiền ký túc xá) và không phát hiện khi xem "Danh sách việc" | Bấm "Sửa" ở thẻ bài tập chương 3, bấm ô hạn, chọn ngày 4 trên lịch rồi "Lưu sửa". Bấm "Bỏ" ở thẻ mua đồ. Ở bảng tổng kết lướt qua rồi bấm "Lưu 4 việc", không xem "Ghi chú AI bỏ qua" | Bấm "Bỏ" ở thẻ mua đồ. Bấm "Sửa" ở bài tập chương 3, bấm ô hạn, chọn ngày 4 trên lịch rồi "Lưu". Không dùng "Hoàn tác tất cả" và công tắc "Tự quét mỗi tối" |
| Help Needed: số lần hỏi người điều phối | 1 lần: "Cái ngày này nhập kiểu gì?" (người điều phối hỏi lại: "Theo bạn nên nhập thế nào?") | 1 lần: "Nó đang load à?" (người điều phối im lặng, màn hình tự chuyển) | 0 |
| Hoàn thành nhiệm vụ? (nếu không: kẹt ở đâu) | Có, nhưng danh sách chỉ có 3 việc, thiếu đóng tiền ký túc xá | Có, lưu 4 việc đủ hạn | Có, 4 việc đủ hạn và nhắc |
| Nhiễu giao diện chung (bấm vào ô tìm kiếm, nút chọn ngày, thanh tab dưới đáy…) | Không | Không | Khi vào màn hình đầu, bấm thử tab "Nhắc" ở thanh dưới đáy, không có phản hồi, sau đó mới thấy thông báo 21:30 |

**Selected Option:** Option C

**Trade-offs (lý do chọn, chấp nhận hy sinh gì):** P3: "C tiện nhất, nó tự nhắc luôn, mình hay quên mở lại lắm." Chấp nhận việc AI có thể đưa nhầm ghi chú vào danh sách, đổi lấy việc không phải tự nhớ đánh dấu (A) hay tự nhớ bấm rà mỗi tối (B). Khi hỏi muốn tự làm khâu nào: "Hạn của mấy việc nhóm trưởng giao thì mình muốn tự xem lại, còn gom với nhắc thì để nó làm." Còn lấn cấn: "Nếu nó bỏ sót cái nhóm trưởng giao mà mình không biết thì cũng toang."

**Counter-evidence (điều đi ngược kỳ vọng của nhóm):**
- P3 lo nhất là AI bỏ sót việc, nhưng ở Option C lại không kéo xuống mục "Ghi chú AI bỏ qua", đúng phần nhóm thiết kế để bắt lỗi bỏ sót. Ở Option B, mục này nằm trong bảng tổng kết nhưng P3 cũng không xem.
- Ở Option A, chính P3 tự bỏ sót ghi chú ghi âm (đóng tiền ký túc xá), giống chuyện quên việc ở ngày 17. Option "người tự làm" chưa chắc an toàn hơn.

## 4 tầng ghi chép

1. **Observed** (nguyên văn, thao tác thực tế):
   - C: bấm thông báo, bỏ thẻ mua đồ ngay khi thấy viền vàng ("Ủa cái này sao lại thành việc được?"), sửa hạn bài tập chương 3, không mở ghi chú gốc, không xem "Ghi chú AI bỏ qua".
   - A: tự đánh dấu 3 ghi chú, dùng "Gợi ý hạn" 2 lần, lướt qua ghi chú ghi âm và bỏ sót việc đóng tiền ký túc xá, hỏi cách nhập ngày.
   - B: bấm "Giữ" nhanh ở 3 thẻ đầu, sửa hạn bài tập, bỏ thẻ mua đồ, lưu 4 việc mà không xem "Ghi chú AI bỏ qua".
   - Chọn C: "C tiện nhất, nó tự nhắc luôn, mình hay quên mở lại lắm."
2. **Interpreted** (mình đoán vì sao):
   - P3 chỉ dừng lại ở chỗ có tín hiệu màu (viền vàng, cảnh báo vàng). Thẻ "Độ tự tin: cao" thì tin luôn, không kiểm tra nguồn.
   - Mục "Ghi chú AI bỏ qua" nằm cuối màn hình nên không được nhìn thấy. Lỗi bỏ sót vẫn vô hình dù đã có cơ chế bắt nó.
   - Ở A, phải tự đọc và đánh dấu từng ghi chú nên dễ sót, nhất là ghi âm. Nhu cầu "không phải tự nhớ" của P3 ở ngày 17 lặp lại ở đây.
3. **Decided: Next Change** (đề xuất sửa gì): đưa thông tin bỏ sót lên chỗ người dùng nhìn thấy ngay. Trong thông báo và ở đầu danh sách của C, ghi rõ "AI bỏ qua 2 ghi chú, bấm để xem", thay vì để mục này ở cuối. Phụ: đổi ô chọn ngày ở A sang các lựa chọn nhanh (Hôm nay / Mai / Thứ Sáu…) để không phải đoán định dạng ngày.
4. **Still Unproven** (điều chưa chắc sau một người thử): P3 có thật sự mở danh sách và tin nhắc của C mỗi tối trong đời thực không. Một người thử chưa đủ để biết việc không xem "Ghi chú AI bỏ qua" là do vị trí của mục này hay do người dùng nói chung tin AI.
