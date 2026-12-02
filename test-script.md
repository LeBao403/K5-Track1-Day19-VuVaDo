# Kịch bản test (Chặng 5) · dùng chung cho cả 3 phiên

> Cả nhóm đã rà và chốt ở Chặng 5. Mỗi phiên 20 phút, người điều phối không chạm chuột, không giải thích giao diện.

## Thứ tự thử A/B/C

| Người điều phối | Tester | Thứ tự |
| :--- | :--- | :--- |
| Đinh Lê Thịnh | P2 | A → B → C |
| Nguyễn Thế Văn | P1 | B → C → A |
| Lê Quân Bảo | P3 | C → A → B |

## Trước phiên test

- **Chạy thử kịch bản một lượt trong nhóm** (sau khi đủ A, B, C): một người làm tester, một người đọc kịch bản từ đầu đến cuối. Sửa chỗ nào đọc lên thấy vướng, nhiệm vụ không hợp với option nào, hoặc nút nào chưa chạy.
- Mở sẵn link Trang bắt đầu trên thiết bị cho tester dùng, bấm "Làm lại từ đầu":
  https://lebao403.github.io/K5-Track1-Day19-VuVaDo/prototype/index.html
  (Link của từng option xem trong `prototype-link.md`.)
- Mở sẵn phiếu `prototype-feedback-<MãHV>.md` của mình.
- Chuẩn bị app ghi âm trên điện thoại, pin trên 30%.

## Timeline 20 phút

| Phút | Việc |
| :--- | :--- |
| 0–2 | Câu mở đầu, câu hỏi bối cảnh |
| 2–14 | Tester tự thử 3 option theo thứ tự, mỗi option khoảng 4 phút. Giữa các option dùng câu chuyển ở mục 3b |
| 14–18 | 3 câu hỏi so sánh |
| 18–20 | Câu kết thúc (mục 7), dừng ghi âm, hoàn thiện phiếu Feedback Note |

## 1. Câu mở đầu

> "Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Không có câu trả lời nào đúng hay sai. Bạn cứ thoải mái tự thao tác và nói to những gì mình đang nghĩ; mình chỉ ngồi quan sát và hạn chế can thiệp để xem giao diện có tự giải thích được không nhé."

**Xin ghi âm (trước khi bấm ghi):**
> "Mình xin ghi âm buổi này để ghi chép cho chính xác, chỉ dùng cho bài học, giảng viên và TA xem, không chia sẻ công khai. Bạn đồng ý không?"

- Chỉ bấm ghi **sau khi** tester đồng ý. Bấm xong, hỏi lại một lần để bản ghi có câu đồng ý: "Bạn đồng ý cho mình ghi âm nhé?"
- Tester không đồng ý thì vẫn test bình thường, chỉ ghi tay.
- Sau buổi: đặt tên file `<MãHV>-test-recording`, upload lên Drive để chế độ "Anyone with the link", dán link vào phiếu Feedback Note của mình.

## 2. Câu hỏi bối cảnh (tối đa 2 phút)

> "Gần đây bạn có từng gặp khó khăn khi phải tìm lại hoặc nhớ làm một việc mình đã ghi vội không?"

Nếu tester chưa từng gặp: vẫn cho thử để tìm chỗ tương tác bị gãy, nhưng không dùng phản hồi của họ để kết luận về giá trị sản phẩm.

## 3. Nhiệm vụ (giao đích đến, không chỉ nút)

> "Giả sử bây giờ là tối thứ Tư, bạn vừa qua một ngày bận và đã ghi vội nhiều thứ. Với mỗi phương án, bạn hãy dùng nó để chắc chắn mình không bỏ sót việc cần làm nào trong ghi chú hôm nay, và biết hạn của từng việc."

Không nói: "bấm nút này", "đánh dấu ở đây", "đây là AI".

### 3b. Chuyển giữa các option

Thử xong một option (hoặc hết khoảng 4 phút):
> "Giờ bạn thử phương án [B] với cùng nhiệm vụ nhé."

- Tester tự bấm **"Về trang chọn phương án"** rồi chọn phương án tiếp theo đúng thứ tự. Người điều phối chỉ nói tên phương án, không chỉ tay, không bấm hộ.
- Nhắc lại nhiệm vụ nếu tester hỏi, nói y nguyên câu ở mục 3, không giải thích thêm.

### 3c. Khi tester kẹt quá 4 phút ở một option

1. Dùng **một** câu hỏi cứu hộ (mục 6), ví dụ: "Bạn định làm gì tiếp theo trên màn hình này?"
2. Vẫn kẹt sau khoảng 30 giây: ghi vào phiếu **"Không hoàn thành"** kèm chỗ bị kẹt và lời tester nói, rồi chuyển sang option tiếp theo.
3. Không giải thích cách làm. Chỗ tester kẹt là dữ liệu quan trọng, không phải lỗi của tester.

### 3d. Phần giao diện chung không thuộc option

Khung chung có những phần chỉ để dựng bối cảnh điện thoại, không thuộc cơ chế A/B/C:
- **Bấm vào không có tác dụng:** ô tìm kiếm, thanh tab dưới đáy (Ghi chú, Việc, Nhắc, Cài đặt).
- **Bấm được:** nút chọn ngày ("Thứ Tư, 2 tháng 12") mở lịch tháng. Bản thử chỉ có ghi chú ngày 2/12, chọn ngày khác sẽ báo "Không có ghi chú nào ngày …".

Cách xử lý:
- Tester bấm vào những phần này: **không giải thích**, cứ quan sát tiếp.
- Ghi vào phiếu ở dòng riêng **"Nhiễu giao diện chung"**, **không tính** vào First Action hay Hesitation của option đang thử. Đây là phần giống nhau ở cả A, B, C, không phản ánh cơ chế.
- Nếu nhiều tester bị vướng ở đây thì đưa vào phần tổng hợp như một vấn đề của khung chung.

## 4. Bảy hành vi cần quan sát

| Hành vi | Ghi gì |
| :--- | :--- |
| First Action | Mắt nhìn đâu, bấm gì đầu tiên ở mỗi option |
| Hesitation | Chỗ dừng hoặc chần chừ quá 3 giây, cau mày |
| Evidence Read / Ignored | Có mở ghi chú gốc, có đọc nhãn độ tự tin hoặc cảnh báo "chưa rõ hạn" không |
| Misunderstanding | Tưởng nút làm A nhưng thực ra làm B |
| Help Needed | Số lần quay sang hỏi người điều phối |
| Correction / Recovery | Có phát hiện mục "mua đồ" bị đưa nhầm và việc bài tập chưa có hạn không? Sửa bằng nút nào? |
| Selected Option & Trade-offs | Chọn option nào, chấp nhận hy sinh điều gì |

## 5. Câu hỏi so sánh (phút 14–18)

1. "Đặt mình vào tối thứ Tư đó, bạn sẽ chọn dùng phương án A, B hay C? Vì sao?"
2. "Ở phương án bạn chọn, bạn muốn tự tay làm khâu nào nhất, và sẵn lòng để AI tự làm khâu nào?"
3. "Điểm nào ở phương án bạn chọn khiến bạn vẫn thấy lấn cấn hoặc chưa yên tâm?"

## 6. Luật điều phối

1. Chỉ tester chạm chuột và bàn phím.
2. Cùng một nhiệm vụ cho cả 3 option.
3. Không giải thích icon hay nút.
4. Không lấp khoảng im lặng.
5. Không hỏi "Bạn có thích không?"
6. Tester hỏi "Cái này hoạt động thế nào?" thì hỏi lại: "Theo bạn, nó nên hoạt động thế nào là hợp lý nhất?"

**Câu hỏi cứu hộ khi tester bế tắc:**
- "Bạn cứ nói to những gì đang nghĩ nhé."
- "Bạn định làm gì tiếp theo trên màn hình này?"
- "Theo bạn, hệ thống nên phản hồi thế nào thì bạn thấy yên tâm nhất?"

## 7. Câu kết thúc

> "Cảm ơn bạn nhiều nha. Những gì bạn làm hôm nay giúp nhóm mình biết cần sửa chỗ nào trong thiết kế."

Sau đó dừng ghi âm. Ghi phiếu **ngay**, khi còn nhớ rõ: tester làm gì, nói gì (nguyên văn), dừng ở đâu. Diễn giải để riêng ở phần 4 tầng của phiếu.
