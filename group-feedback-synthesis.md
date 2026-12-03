# Group Feedback Synthesis

> Tổng hợp từ 3 phiếu Feedback Note ở Chặng 6 (P1 của Văn, P2 của Thịnh, P3 của Bảo). Chi tiết từng phiên xem các file `prototype-feedback-*.md`.

| Nội dung đối chiếu | Feedback 1: Văn với P1 (B → C → A) | Feedback 2: Thịnh với P2 (A → B → C) | Feedback 3: Bảo với P3 (C → A → B) | Pattern hoặc điểm đối lập |
| :--- | :--- | :--- | :--- | :--- |
| First Action | A: "Đánh dấu là việc" ở ghi chú 08:40 · B: bấm ngay "Rà việc hôm nay" · C: bấm thẳng thông báo 21:30 | A: "Đánh dấu là việc" ở 08:40 rồi "Gợi ý hạn" · B: "Rà việc hôm nay" · C: bấm thông báo 21:30 | A: "Đánh dấu là việc" ở 08:40 · B: "Rà việc hôm nay" ngay · C: bấm thông báo 21:30 | **Lặp lại ở cả 3:** điểm bắt đầu của mỗi option tự giải thích được, không ai phải hỏi người điều phối (Help Needed: P1 0, P2 0, P3 1 lần ở A và 1 lần ở B, đều là câu hỏi về ô ngày hoặc màn chờ) |
| Major Breakdown | A: quên đặt hạn cho ghi chú ghi âm 12:30, phải quay lại sửa · C: khựng lại vì AI tự đặt nhắc khi chưa hỏi ("Ơ nó đặt giờ nhắc sẵn luôn à, chưa hỏi mình mà") | Cả A, B, C: AI đề xuất hạn **5/12** cho ghi chú "trước ngày 5", dù thẻ ghi "Độ tự tin: cao". P2 dừng 4–6 giây ở mục này và tự chọn 4/12 · C: dừng 5 giây khi thấy AI đã tạo việc trước khi duyệt | A: bỏ sót hẳn việc đóng tiền ký túc xá (ghi âm) · B, C: không xem mục "Ghi chú AI bỏ qua" | **Điểm chung:** chỗ vỡ đều nằm ở **hạn và nhắc của từng việc**, không nằm ở việc nhận ra việc. P2 phát hiện AI hiểu sai mốc "trước ngày 5" ở một thẻ độ tự tin cao. **Đối lập:** P1, P3 tin luôn thẻ độ tự tin cao, còn P2 mở nguồn kiểm tra |
| Control Taken | B, C: "Bỏ" thẻ mua đồ, "Sửa" và chọn hạn trên lịch cho bài tập chương 3 · A: "Sửa hạn" từ Danh sách việc. Không dùng "Hoàn tác tất cả", "Dừng rà" | B, C: "Sửa" hạn đóng tiền qua lịch thành 4/12, "Bỏ" mua đồ · C: tắt "Tự quét mỗi tối". Thấy "Hoàn tác" nhưng không thử, không dùng "Hoàn tác tất cả" | B, C: "Bỏ" thẻ mua đồ, "Sửa" và chọn hạn trên lịch cho bài tập chương 3. Không dùng "Hoàn tác tất cả" hay tắt tự quét | **Lặp lại ở cả 3:** ai cũng tìm thấy "Bỏ" và "Sửa", chọn hạn trên lịch thành công. **Chưa ai dùng** "Hoàn tác tất cả" hay "Dừng rà", nên các đường phục hồi lớn chưa được kiểm chứng |
| Selected Option | Option C | Option B | Option C | **Đối lập:** P1 và P3 chọn C vì không phải tự nhớ rà; P2 chọn B vì muốn duyệt trước khi lưu. Không kết luận theo số phiếu, vì lý do chọn của cả 3 cùng xoay quanh một điểm (xem Key Trade-off) |
| Key Trade-off | Đổi quyền duyệt trước lấy việc không phải tự nhớ rà, nhưng muốn tự xác nhận giờ nhắc: "Mình muốn tự xác nhận lại giờ nhắc trước khi nó bật chuông" | Chấp nhận phải nhớ mở bước rà và bấm nhiều hơn, đổi lấy quyền quyết định mục nào được lưu và tự kiểm tra hạn quan trọng từ nguồn | Chấp nhận AI có thể đưa nhầm, đổi lấy việc không phải tự nhớ, nhưng: "Hạn của mấy việc nhóm trưởng giao thì mình muốn tự xem lại" | **Lặp lại ở cả 3, kể cả người chọn C:** sẵn lòng để AI **gom việc**, nhưng muốn **tự xác nhận hạn và nhắc**. Khác nhau chỉ ở chỗ chấp nhận làm thêm bao nhiêu bước |

## Next Change (đúng một)

- **Thêm bước xác nhận hạn ngay trên từng thẻ việc do AI đề xuất (áp dụng cho B và C):** đặt câu gốc chứa mốc thời gian ngay cạnh hạn AI đoán (ví dụ "trước ngày 5" → AI đoán 5/12), kèm 2 nút **Đúng** / **Sửa**. Với C, chưa bật nhắc cho việc nào chưa được xác nhận hạn. Nhãn độ tự tin cao không thay cho bước xác nhận này.

## Dữ kiện từ 3 phiên dẫn tới quyết định này

- **P2:** ở cả 3 option, AI đề xuất hạn 5/12 cho ghi chú "trước ngày 5" dù thẻ ghi "Độ tự tin: cao". P2 dừng 6 giây ở A, 4 giây ở B, 5 giây ở C, rồi tự chọn 4/12. Đề xuất Next Change của chính P2 trong phiếu cũng là "thêm bước xác nhận cách hiểu hạn khi nguồn chứa 'trước'".
- **P1:** khựng lại khi C tự đặt nhắc ("chưa hỏi mình mà") và nói muốn "tự xác nhận lại giờ nhắc trước khi nó bật chuông".
- **P3:** chọn C nhưng muốn tự xem lại hạn của việc nhóm trưởng giao.
- **Cả 3:** không ai mở nguồn ở mọi thẻ độ tự tin cao. Với người không mở nguồn (P1, P3), sai sót kiểu "trước ngày 5" sẽ lọt qua. Đưa câu gốc lên ngay cạnh hạn giúp kiểm tra mà không phải bấm mở.

**Phát hiện phụ (không phải Next Change):**
- Dữ liệu "AI" dựng sẵn hiểu "trước ngày 5" thành hạn 5/12. Đây vừa là lỗi của bộ dữ liệu mẫu, vừa là ví dụ thật về loại lỗi AI có thể mắc ở sản phẩm thật.
- Ở A, hai phiên (P1, P3) bỏ sót hoặc quên đặt hạn cho ghi chú ghi âm. Ở B và C, hai phiên không xem mục "Ghi chú AI bỏ qua". Cần thêm người thử trước khi quyết định có đưa mục này lên đầu danh sách không.
- Khung chung: P1 bấm nhầm tab "Việc" và ô tìm kiếm trang trí. Nên làm mờ các phần không bấm được.

## Still Unproven

- **Mới có 3 người thử.** Chưa biết người dùng có thường phát hiện sai hạn kiểu "trước ngày 5" không: P2 phát hiện, còn P1 và P3 không mở nguồn ở thẻ độ tự tin cao.
- **Chưa biết B hay C phù hợp hơn ngoài đời thực.** P2 chọn B nhưng tự nhận "nếu quên mở B thì lợi ích tự nhắc của C vẫn chưa được thay thế". Chưa có dữ liệu người dùng có nhớ rà mỗi tối không.
- **Hiệu ứng học bài:** mỗi người thử cùng một bộ 7 ghi chú qua 3 option, nên từ option thứ hai đã quen dữ liệu (P2 tự ghi nhận điều này). Khả năng bắt lỗi ở option sau có thể cao hơn thực tế.
- **Các đường phục hồi lớn** ("Hoàn tác tất cả", "Dừng rà") chưa ai dùng, nên chưa biết người dùng có tìm thấy khi AI sai nhiều.
- Chưa test trên điện thoại thật, với nhắc thật và với ghi chú thật ngoài bộ 7 ghi chú mẫu. Đây không phải kết luận "đã validated".
