# Kịch bản test (Chặng 5) · dùng chung cho cả 3 phiên

> Bản nháp, nhóm rà lại ở Chặng 5. Mỗi phiên 20 phút, người điều phối không chạm chuột, không giải thích giao diện.

## Thứ tự thử A/B/C

| Người điều phối | Tester | Thứ tự |
| :--- | :--- | :--- |
| Đinh Lê Thịnh | P2 | A → B → C |
| Nguyễn Thế Văn | P1 | B → C → A |
| Lê Quân Bảo | P3 | C → A → B |

## Timeline 20 phút

| Phút | Việc |
| :--- | :--- |
| 0–2 | Câu mở đầu, câu hỏi bối cảnh |
| 2–14 | Tester tự thử 3 option theo thứ tự, mỗi option khoảng 4 phút, bấm "Làm lại từ đầu" giữa các option |
| 14–18 | 3 câu hỏi so sánh |
| 18–20 | Người điều phối hoàn thiện phiếu Feedback Note |

## 1. Câu mở đầu

> "Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Không có câu trả lời nào đúng hay sai. Bạn cứ thoải mái tự thao tác và nói to những gì mình đang nghĩ; mình chỉ ngồi quan sát và hạn chế can thiệp để xem giao diện có tự giải thích được không nhé."

## 2. Câu hỏi bối cảnh (tối đa 2 phút)

> "Gần đây bạn có từng gặp khó khăn khi phải tìm lại hoặc nhớ làm một việc mình đã ghi vội không?"

Nếu tester chưa từng gặp: vẫn cho thử để tìm chỗ tương tác bị gãy, nhưng không dùng phản hồi của họ để kết luận về giá trị sản phẩm.

## 3. Nhiệm vụ (giao đích đến, không chỉ nút)

> "Giả sử bây giờ là tối thứ Tư, bạn vừa qua một ngày bận và đã ghi vội nhiều thứ. Với mỗi phương án, bạn hãy dùng nó để chắc chắn mình không bỏ sót việc cần làm nào trong ghi chú hôm nay, và biết hạn của từng việc."

Không nói: "bấm nút này", "đánh dấu ở đây", "đây là AI".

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
