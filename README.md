# K5-Track1-Day19-VuVaDo

Danh sách thành viên: xem [TEAM.md](TEAM.md). Repo ngày 17: https://github.com/zannngyn/K5-Track1-Day17-VuVaDo

> Trạng thái: **bản nháp trước buổi học.** Mục 2 và 3 là đề xuất để nhóm chốt ở Chặng 1 và Chặng 2. Mục 4, 5, 6 điền sau khi dựng prototype và test.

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

**Bằng chứng từ ngày 17** (chi tiết trong repo ngày 17, thư mục `interview/`):
- P3 lưu việc ở ít nhất 3 nơi (ảnh, note điện thoại, Notepad máy tính); tìm lại "tầm 10 đến 15 phút"; quên việc nhóm trưởng giao, "phải vài ngày sau nhóm trưởng nhắc" mới nhớ ra và bị mắng.
- P1 và P3 không có thời điểm rà lại cố định: P1 mở lại "khi rảnh", P3 mở khi "đột nhiên nhớ ra".
- Cả P1 và P3 đều ưu tiên ghi nhanh hơn tìm dễ: "Ghi note khá là nhanh… mà việc tìm thì hơi bất tiện hơn" (P3).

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

### Đinh Lê Thịnh (2A202603953)

### Lê Quân Bảo (2A202603888)

## 5. Dữ liệu kiểm thử và bài học

*(Điền sau Chặng 6.)*

### Tóm tắt từng phiên test
- Phiên của Văn với P1: xem [prototype-feedback-2A202603474.md](prototype-feedback-2A202603474.md)
- Phiên của Thịnh với P2: xem [prototype-feedback-2A202603953.md](prototype-feedback-2A202603953.md)
- Phiên của Bảo với P3: xem [prototype-feedback-2A202603888.md](prototype-feedback-2A202603888.md)

### Tổng hợp 3 phiên, Next Change, Still Unproven
Xem [group-feedback-synthesis.md](group-feedback-synthesis.md).

## 6. AI Support Log

*(Tóm tắt từ [ai-support-log.md](ai-support-log.md) sau khi hoàn thành.)*
