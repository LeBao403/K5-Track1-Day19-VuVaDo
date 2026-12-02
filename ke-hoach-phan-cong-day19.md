# Phân công Lab 19 · Nhóm VuVaDo

Repo: https://github.com/LeBao403/K5-Track1-Day19-VuVaDo · **Hạn nộp: 23:59 ngày 3/12**

## Ngữ cảnh ngắn

- Ngày 17 nhóm tìm vấn đề. Ngày 19 nhóm **thử 3 cách giải**, khác nhau ở chỗ người làm bao nhiêu, AI làm bao nhiêu.
- Vấn đề: sinh viên ghi vội việc (nhất là việc người khác giao) vào ảnh, note, ghi âm, rồi quên tới khi bị nhắc.
- Mỗi người dựng **1 option**, nhưng khi test phải cho tester thử **cả 3 option**.
- Prototype là HTML trong thư mục `prototype/`. Mở `prototype/index.html` để chạy. **Chỉ sửa file option của mình.**
- "AI" là dữ liệu viết sẵn, cố ý sai 2 chỗ (đưa nhầm ghi chú mua đồ, bài tập chưa rõ hạn) để xem tester có sửa không.

| Option | Cách hoạt động | Người dựng | Tester |
| :--- | :--- | :--- | :--- |
| A | Người dùng tự đánh dấu việc và chọn hạn. AI chỉ gợi ý hạn khi được hỏi | Thịnh | P2 |
| B | Người dùng bấm "Rà việc hôm nay", AI soạn nháp, người dùng duyệt từng mục | Văn | P1 |
| C | AI tự quét lúc 21:30, tự tạo danh sách và nhắc. Người dùng sửa hoặc hoàn tác | Bảo | P3 |

---

## Đinh Lê Thịnh · Option A · Tester P2

| Khi nào | Việc | File |
| :--- | :--- | :--- |
| Trước buổi học | Hẹn P2 có mặt lúc test | |
| Chặng 3 | Điền cột Option A trong bảng 4 trụ cột | `three-option-design-sheet.md` |
| Chặng 4 | Dựng Option A: mỗi ghi chú có nút "Đánh dấu là việc", chọn hạn, nút "Gợi ý hạn". AI không tự đánh dấu | `prototype/option-a.html` |
| Chặng 4 | Bấm thử Option B và C của bạn khác | |
| Chặng 6 | Test với P2, thứ tự **A → B → C** | `prototype-feedback-2A202603953.md` |
| Sau buổi học | Viết đoạn đóng góp và tóm tắt phiên test của mình | `README.md` mục 4, 5 |

## Nguyễn Thế Văn · Option B · Tester P1

| Khi nào | Việc | File |
| :--- | :--- | :--- |
| Trước buổi học | Điền 3 insight từ notes ngày 17 | `insight-summary.md` |
| Trước buổi học | Liên lạc P1 (hôm qua chưa xin được liên lạc) | |
| Chặng 1 | Đọc to Insight Summary cho nhóm | |
| Chặng 3 | Điền cột Option B trong bảng 4 trụ cột | `three-option-design-sheet.md` |
| Chặng 4 | Dựng Option B: nút "Rà việc hôm nay", hiện từng việc kèm ghi chú gốc, mỗi mục Giữ / Sửa / Bỏ, rồi Lưu | `prototype/option-b.html` |
| Chặng 4 | Bấm thử Option A và C của bạn khác | |
| Chặng 6 | Test với P1, thứ tự **B → C → A** | `prototype-feedback-2A202603474.md` |
| Sau buổi học | Viết đoạn đóng góp và tóm tắt phiên test của mình | `README.md` mục 4, 5 |

## Lê Quân Bảo · Option C · Tester P3

| Khi nào | Việc | File |
| :--- | :--- | :--- |
| Trước buổi học | ✅ Tạo repo và khung chung (README, design sheet, test script, prototype, các mẫu) | |
| Trước buổi học | Bật GitHub Pages, điền link prototype | `prototype-link.md` |
| Trước buổi học | Hẹn P3 | |
| Chặng 3 | Điền cột Option C trong bảng 4 trụ cột | `three-option-design-sheet.md` |
| Chặng 4 | Dựng Option C: thông báo 21:30, danh sách việc đã tạo kèm nguồn, sửa / bỏ / "Hoàn tác tất cả" | `prototype/option-c.html` |
| Chặng 4 | Bấm thử Option A và B của bạn khác | |
| Chặng 6 | Test với P3, thứ tự **C → A → B** | `prototype-feedback-2A202603888.md` |
| Sau buổi học | Viết đoạn đóng góp và tóm tắt phiên test của mình | `README.md` mục 4, 5 |

---

## Việc chung đã xong

Bản nháp đã có sẵn trong repo, trên lớp chỉ cần đọc lại và chốt.

| Việc | Ai làm | File |
| :--- | :--- | :--- |
| Tạo repo, `TEAM.md` | Bảo | `TEAM.md` |
| Nháp giả thuyết vấn đề (5 thành tố, bằng chứng ngày 17, ẩn số) | Bảo (dùng Claude, đã ghi AI log) | `README.md` mục 2 |
| Nháp mô tả 3 option | Bảo (dùng Claude) | `README.md` mục 3 |
| Nháp phần giống và khác nhau giữa 3 option, 7 ghi chú mẫu, Distance Check | Bảo (dùng Claude) | `three-option-design-sheet.md` |
| Nháp kịch bản test | Bảo (dùng Claude) | `test-script.md` |
| Khung prototype dùng chung (trang bắt đầu, dữ liệu mẫu, nút "Làm lại từ đầu") | Bảo (dùng Claude) | `prototype/` |
| Các file mẫu trống (phiếu test, tổng hợp, link, insight) và AI log | Bảo (dùng Claude) | các file còn lại |

## Việc chung còn lại (trên lớp)

| Khi nào | Việc | File |
| :--- | :--- | :--- |
| Chặng 1 · 15 phút | Chốt giả thuyết vấn đề | `README.md` mục 2 |
| Chặng 2 · 20 phút | Chốt 3 option, phần giống và khác nhau giữa chúng | `three-option-design-sheet.md` |
| Chặng 3 · 30 phút | Rà bảng 4 trụ cột sau khi mỗi người điền cột của mình | `three-option-design-sheet.md` |
| Chặng 4 · 10 phút đầu | Chốt dữ liệu mẫu trước khi chia nhau dựng | `prototype/fixture.js` |
| Chặng 4 · 5 phút cuối | Kiểm tra link và nút "Làm lại từ đầu" | |
| Chặng 5 · 15 phút | Rà kịch bản test | `test-script.md` |
| Chặng 6 · 20 phút cuối | Tổng hợp 3 phiên, chốt **một** Next Change | `group-feedback-synthesis.md` |
| Sau buổi học | README mục 6, AI log, mỗi người dán link repo vào Lab Submission | `README.md`, `ai-support-log.md` |

## Nhớ khi làm

- Test: không chạm chuột, không giải thích, không hỏi "bạn có thích không".
- Dùng AI việc gì thì tự ghi vào `ai-support-log.md`.
- Trước khi làm thì `git pull`. Khi push, chỉ `git add` file của mình.
