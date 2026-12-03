# Prototype Feedback Note: Đinh Lê Thịnh (2A202603953)

- Tester: P2 - (người đã phỏng vấn ở ngày 17) · Thứ tự thử: A → B → C
- Trạng thái: Đã chạy thử tương tác trên trình duyệt.
- Bối cảnh: sinh viên ghi vội việc học/việc nhóm, muốn AI gom việc nhưng muốn duyệt trước khi lưu.
- Tester đã từng gặp tình huống: từng bỏ sót việc nhóm vì ghi chú rời rạc, phải hỏi lại bạn cùng nhóm.
- Ngày chạy thử: 03/12/2026.
- Môi trường: bản HTML local, code `f728a3b`, trình duyệt tích hợp; bắt đầu từ trang chọn phương án.

> Các thao tác và phản hồi màn hình dưới đây là quan sát từ phiên người thật. Lựa chọn phương án và nhận xét là của P2. Đã đo thời gian do dự và thời lượng hoàn thành bằng bấm giờ thủ công. P2 chưa xem bộ ghi chú trước khi bắt đầu.

## Bảng quan sát

| Tiêu điểm quan sát | Option A | Option B | Option C |
| :--- | :--- | :--- | :--- |
| First Action: nhìn và bấm gì đầu tiên | Bấm “Đánh dấu là việc” ở ghi chú 08:40, rồi “Gợi ý hạn”. | Bấm “Rà việc hôm nay”; thấy “AI đang đọc 7 ghi chú…” rồi bản nháp mục 1/5. | Bấm thông báo 21:30 “Đã tạo 5 việc và đặt nhắc từ 7 ghi chú hôm nay”. |
| Hesitation: chỗ do dự, dừng hoặc hiểu sai | Dừng 6 giây ở gợi ý hạn đóng tiền: nguồn nói “trước ngày 5” nhưng AI gợi ý 5/12; chọn 4/12 thay vì dùng gợi ý. | Dừng 4 giây ở mục đóng tiền: nhãn tự tin cao nhưng hạn 5/12 vẫn cần đối chiếu với “trước ngày 5”. | Dừng 5 giây khi thấy AI đã tạo việc trước khi duyệt; nhãn tự tin cao của đóng tiền không bảo đảm cách hiểu hạn chính xác. |
| Evidence Checking: có mở ghi chú gốc, có đọc cảnh báo không | Mở gợi ý cả 4 việc. Đọc căn cứ “thứ 6 demo”, “trước buổi mentoring thứ Hai”, “trước ngày 5”. Bài tập không nêu hạn nên để trống. | Mở nguồn các thẻ 08:40, 12:30, 16:45. Kiểm tra nội dung tổng kết gồm hai ghi chú AI bỏ qua; không mở nguồn thẻ mentor trong luồng duyệt. | Mở nguồn mua đồ và đóng tiền. Đọc trạng thái bài tập chưa rõ hạn/chưa đặt nhắc và hai ghi chú AI bỏ qua trong kết quả màn hình; không thêm chúng thành việc. |
| Control & Recovery: có phát hiện mục sai và sửa bằng nút nào | Đánh dấu giao diện, spec, đóng tiền, bài tập. Dùng gợi ý 4/12 và 7/12 cho hai việc đầu; tự nhập 4/12 cho đóng tiền; bỏ qua mua đồ, link và ý tưởng. | Giữ hai việc đầu; “Sửa” đóng tiền → ô Hạn → ngày 4 trên lịch tháng 12/2026 → “Xong” → “Lưu sửa”. Giữ bài tập hạn trống, “Bỏ” mua đồ, “Lưu 4 việc”. | “Bỏ” mua đồ, thấy nút “Hoàn tác” nhưng không thử. Sửa đóng tiền qua lịch thành 4/12/2026 rồi “Lưu”. Tắt “Tự quét mỗi tối”; hệ thống báo từ tối mai không tự tạo việc. Không thử “Hoàn tác tất cả”. |
| Help Needed: số lần hỏi người điều phối | 0 lần. | 0 lần. | 0 lần. |
| Hoàn thành nhiệm vụ? (nếu không: kẹt ở đâu) | Gom đủ 4 việc; có 3 hạn, bài tập “Chưa rõ hạn”. Chưa đạt trọn yêu cầu biết hạn từng việc vì cần kiểm tra LMS. | Lưu thành công; xác nhận “Đã lưu 4 việc, trong đó 1 việc chưa có hạn”. Vẫn cần kiểm tra hạn bài tập trên LMS. | Danh sách sau sửa giữ 4 việc; mua đồ đã bỏ, bài tập chưa hạn/chưa nhắc. Đã kiểm tra trạng thái danh sách, chưa bấm “Xong” cuối luồng. |
| Nhiễu giao diện chung (ô tìm kiếm, nút chọn ngày, tab đáy…) | Không bấm thành phần trang trí; chưa đánh giá được mức gây nhiễu. | Dùng lịch chọn hạn thành công; không thử tìm kiếm, tab đáy hoặc lịch xem ghi chú. | Dùng lịch hạn và công tắc tự quét thành công; không thử tìm kiếm hay tab đáy. |

## So sánh sau khi nhập vai

**Selected Option:** **B**

**Trade-offs (lý do chọn, chấp nhận hy sinh gì):**

- B giảm việc tự gom như A nhưng vẫn cho duyệt từng mục và xem tổng kết trước khi lưu. Phù hợp với vai người muốn kiểm soát hơn C tự tạo trước.
- Sẵn lòng để AI gom việc, đề xuất hạn; muốn tự quyết mục nào được lưu và tự kiểm tra hạn quan trọng từ nguồn.
- Chấp nhận phải nhớ mở bước rà cuối ngày và bấm nhiều lần. Nếu quên mở B thì lợi ích tự nhắc của C vẫn chưa được thay thế.
- Chưa yên tâm về nhãn tự tin cao: ca đóng tiền vẫn cần xác minh. Lưu thành công không đồng nghĩa đã biết chắc mọi hạn.

**Counter-evidence (điều đi ngược kỳ vọng của nhóm):**

- Không chỉ mục tự tin thấp mới cần xem lại: cả ba phương án đều đưa ngày 5/12 cho nguồn “trước ngày 5”. P2 chọn 4/12 để tránh rủi ro, không khẳng định đó là hạn chính thức đã xác minh.
- B cho lưu một việc chưa có hạn và cảnh báo rõ; hoàn thành luồng không đồng nghĩa hoàn thành toàn bộ mục tiêu biết hạn.
- A cũng gom đủ 4 việc trong lượt này. Không thể kết luận A chắc chắn gây bỏ sót hoặc B/C tốt hơn vì P2 đã biết bộ dữ liệu.
- Tắt tự quét ở C có hiệu lực từ tối mai; các việc tối nay vẫn còn. Tắt tự quét khác với hoàn tác việc đã tạo.

## 4 tầng ghi chép

1. **Observed — thao tác thực tế:**
   - A: đánh dấu 08:40, 10:15, 12:30, 16:45; mở gợi ý từng việc; danh sách có hạn 4/12, 7/12, 4/12 và một việc chưa rõ hạn.
   - B: đi qua 5 thẻ; mở nguồn 3 thẻ, sửa đóng tiền, bỏ mua đồ, giữ bài tập chưa hạn; tổng kết có 2 ghi chú AI bỏ qua. Sau lưu, xác nhận 4 việc, 1 việc chưa hạn.
   - C: mở thông báo, nguồn mua đồ/đóng tiền; bỏ mua đồ, sửa đóng tiền sang 4/12, tắt tự quét; nhận thông báo hiệu lực từ tối mai. Bài tập vẫn chưa có nhắc.
   - Có lời nói của P2, dữ liệu ánh mắt và số giây do dự (6 giây ở A, 4 giây ở B, 5 giây ở C).
2. **Interpreted — diễn giải:**
   - B cân bằng giảm công gom việc và quyền duyệt trước khi lưu, theo lựa chọn của P2.
   - Nhãn tự tin có thể làm giảm kiểm tra nguồn, nhưng lượt chạy này P2 vẫn mở nguồn các thẻ chính.
   - Hạn bài tập thiếu do nguồn không nêu; không nên tự bịa ngày để danh sách có vẻ hoàn chỉnh.
3. **Decided: Next Change — một đề xuất, chưa sửa prototype:**
   - Thêm bước xác nhận cách hiểu hạn khi nguồn chứa “trước”: đặt trích dẫn cạnh ngày gợi ý và yêu cầu xác nhận/chỉnh ngày trước khi chốt. Ưu tiên ca đóng tiền “trước ngày 5”, thay vì coi ngày 5 là chắc chắn đúng dựa trên nhãn tự tin cao.
4. **Still Unproven:**
   - P2 có mở nguồn hoặc phát hiện vấn đề “trước ngày 5” không (đã quan sát nhưng chưa đủ mẫu để khái quát).
   - Có nhớ rà B mỗi tối, bị thông báo C làm phiền hay bỏ sót khi dùng A lâu dài không.
   - Khả năng bắt lỗi của người chưa biết dữ liệu và ảnh hưởng học từ A sang B/C.
   - Thời gian thao tác, trải nghiệm điện thoại thật, nhắc thực tế và chất lượng AI ngoài bộ mẫu.
