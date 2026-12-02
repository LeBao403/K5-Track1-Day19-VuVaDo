# Kế hoạch phân công và tiến độ · Lab ngày 19

> File nội bộ cho nhóm. Đọc phần **0. Ngữ cảnh** trước, rồi tới phần việc của mình.
> Cập nhật lần cuối: 2/12, trước buổi học. Ai làm xong việc thì tick `[x]` và push.

---

## 0. Ngữ cảnh (đọc trước)

### Lab 19 là gì?
Ngày 18 không có lab riêng, gộp vào lab 19. **Hạn nộp: 23:59 ngày 3/12.** Mỗi người dán link repo này vào bài Lab Submission.

Ngày 17 nhóm đã **tìm vấn đề** (giả thuyết, phỏng vấn P1, P2, P3). Ngày 19 nhóm **thử giải pháp**: giữ nguyên vấn đề, dựng **3 cách giải khác nhau ở chỗ người làm bao nhiêu, AI làm bao nhiêu**, mỗi cách là một prototype nhỏ 2–3 màn hình. Mỗi người dẫn người mình phỏng vấn hôm qua bấm thử **cả 3 option**, quan sát, rồi cả nhóm chốt **một thay đổi tiếp theo** (Next Change).

### Vấn đề nhóm đang giải (README mục 2)
Sinh viên nhận việc lúc đang bận (nhất là việc nhóm trưởng hoặc mentor giao), ghi vội vào chỗ tiện nhất (ảnh, note, ghi âm). Sau đó họ khó tìm lại và làm đúng hạn, vì việc nằm lẫn với ghi chú thường và họ không có lúc rà lại cố định. Kết quả là chỉ nhớ ra khi bị nhắc, và bị trễ hạn.

Giả thuyết này **đã thu hẹp** so với ngày 17. P3 (của Bảo) có pain rõ: quên việc nhóm trưởng giao, bị mắng, tìm mất 10–15 phút. P1 và P2 kể về ghi chú kiến thức nên quên cũng không sao. Vì vậy giờ chỉ tập trung vào **việc cần làm**.

### 3 option và ai phụ trách

| Option | Cơ chế | Mức AI tự làm | Phụ trách | Vì sao giao người này |
| :--- | :--- | :--- | :--- | :--- |
| **A: Tự đánh dấu khi ghi** | Người dùng tự đánh dấu ghi chú nào là việc và chọn hạn. AI chỉ gợi ý hạn khi được bấm hỏi | Thấp | **Thịnh** | P2 tự sắp xếp việc quan trọng vào "một chỗ đặc biệt". A mô phỏng đúng hành vi đó |
| **B: Cuối ngày rà cùng AI** | Người dùng bấm "Rà việc hôm nay". AI soạn danh sách nháp kèm ghi chú gốc, người dùng duyệt, sửa hoặc bỏ từng mục rồi mới lưu | Trung bình | **Văn** | P1 chỉ mở lại khi rảnh. B kiểm chứng việc người dùng có chịu tự bấm rà không |
| **C: AI tự gom và nhắc** | 21:30 AI tự quét, tự tạo danh sách và đặt nhắc. Người dùng xem lại, sửa, bỏ hoặc hoàn tác | Cao | **Bảo** | P3 quên tới khi bị nhắc và tự đề xuất checklist có nhắc. C sát directive gốc nhất |

Khác biệt giữa 3 option phải nằm ở **cơ chế** (ai làm bước nào), không phải ở màu sắc hay câu chữ. Chi tiết: `three-option-design-sheet.md`.

### Prototype hoạt động thế nào

```
prototype/
├── index.html      ← trang bắt đầu: tình huống, 7 ghi chú, 3 nút chọn phương án   (CHUNG, không sửa riêng)
├── fixture.js      ← dữ liệu mẫu: 7 ghi chú + danh sách việc "AI" viết sẵn          (CHUNG, không sửa riêng)
├── common.css      ← giao diện chung                                                (CHUNG, không sửa riêng)
├── common.js       ← hàm chung: renderNotes(), renderTopbar(), resetPrototype()     (CHUNG, không sửa riêng)
├── option-a.html   ← Thịnh sửa
├── option-b.html   ← Văn sửa
└── option-c.html   ← Bảo sửa
```

- **Chạy thử:** mở `prototype/index.html` bằng trình duyệt, không cần cài gì.
- **Chỉ sửa trong file option của mình**, trong `<div id="critical">` và phần `<script>` cuối file. Phần bối cảnh (7 ghi chú) đã tự hiện sẵn.
- **Không có AI thật.** "AI" là dữ liệu viết sẵn trong `window.FIXTURE.aiTasks`: nhận đúng 4 việc nhưng **cố ý sai 2 chỗ** để xem tester có phát hiện và sửa không:
  - Đưa nhầm ghi chú "Sữa, trứng, mì gói" vào danh sách, độ tự tin **thấp**.
  - Bài tập chương 3 **chưa rõ hạn** (`dueKnown: false`), phải hiện cảnh báo cho người dùng kiểm tra.
- Mỗi việc trong `aiTasks` có `source` (id ghi chú gốc), dùng `findNote(source)` để hiện trích dẫn nguồn.
- Nút "Làm lại từ đầu" và "Về trang chọn phương án" đã có sẵn ở cuối mỗi trang.
- Ở đầu mỗi file option có một khối ghi chú ẩn cho người điều phối (`<!-- THÔNG TIN KIỂM THỬ -->`). Điền 3 dòng trong đó cho option của mình.

### Luật bắt buộc
- Option nào cũng phải có cách **sửa, bỏ hoặc hoàn tác** khi AI sai, và hiện **nguồn** cùng **độ không chắc chắn**.
- Prototype phải **tự dùng được**: tester tự bấm qua A, B, C mà không cần ai giải thích.
- Khi test: người điều phối **không chạm chuột, không giải thích**, không hỏi "bạn có thích không". Kịch bản trong `test-script.md`.
- Dùng AI cho việc gì thì **tự ghi một dòng vào `ai-support-log.md`**. Không dùng AI để viết phiếu ghi test, phần đóng góp cá nhân hay bài học.

---

## 1. Tiến độ hiện tại

### Đã xong (Bảo, push ngày 2/12)
- [x] Tạo repo, thêm collaborator, `TEAM.md`
- [x] Nháp Hypothesis Problem 5 thành tố (README mục 2), mô tả 3 option (README mục 3)
- [x] `three-option-design-sheet.md`: Comparison Contract, bộ 7 ghi chú mẫu, Distance Check, điểm tương tác then chốt
- [x] `test-script.md`: kịch bản test Chặng 5
- [x] Khung prototype dùng chung (`prototype/`)
- [x] Mẫu trống: `insight-summary.md`, 3 file `prototype-feedback-*.md`, `group-feedback-synthesis.md`, `prototype-link.md`, `ai-support-log.md`

Các phần nháp ở trên **nhóm vẫn phải đọc lại và chốt** ở Chặng 1–2. Ai thấy chỗ nào chưa ổn thì sửa luôn và ghi vào AI log cột "Phần nhóm đã tự chỉnh sửa / bác bỏ".

### Còn lại, theo từng người

#### Nguyễn Thế Văn (2A202603474) · Option B · tester P1
- [ ] **Trước buổi học:** điền `insight-summary.md` (3 insight từ 3 notes ngày 17, kèm mốc thời gian)
- [ ] **Trước buổi học:** liên lạc P1 hẹn thử ở lớp. Hôm qua chưa xin được liên lạc của P1
- [ ] Chặng 3: điền cột **Option B** trong bảng Human–AI Decision Table (`three-option-design-sheet.md` mục 4.2)
- [ ] Chặng 4: dựng `prototype/option-b.html`. Gợi ý luồng: nút "Rà việc hôm nay" → hiện từng việc trong `aiTasks` kèm ghi chú gốc, nhãn độ tự tin, cảnh báo nếu chưa rõ hạn → mỗi mục có Giữ / Sửa / Bỏ → nút "Lưu danh sách" → màn hình kết quả. Không lưu gì nếu chưa bấm duyệt
- [ ] Chặng 6: test với P1 theo thứ tự **B → C → A**, điền `prototype-feedback-2A202603474.md`
- [ ] Sau buổi học: README mục 4 (đoạn đóng góp của mình) và tóm tắt phiên test ở mục 5; thêm dòng AI log nếu có dùng

#### Đinh Lê Thịnh (2A202603953) · Option A · tester P2
- [ ] **Trước buổi học:** liên lạc P2 hẹn thử ở lớp
- [ ] Chặng 3: điền cột **Option A** trong bảng Human–AI Decision Table
- [ ] Chặng 4: dựng `prototype/option-a.html`. Gợi ý luồng: mỗi ghi chú có nút "Đánh dấu là việc" (dùng `renderNotes("notes", { extra: n => ... })`) → chọn hạn → nút nhỏ "Gợi ý hạn" thì hiện hạn lấy từ `aiTasks` (nếu `dueKnown: false` thì báo không tìm thấy hạn) → danh sách việc đã đánh dấu, có nút bỏ đánh dấu. AI **không** tự đánh dấu gì
- [ ] Chặng 6: test với P2 theo thứ tự **A → B → C**, điền `prototype-feedback-2A202603953.md`
- [ ] Sau buổi học: README mục 4 và tóm tắt phiên test ở mục 5; thêm dòng AI log nếu có dùng

#### Lê Quân Bảo (2A202603888) · Option C · tester P3
- [ ] **Trước buổi học:** bật GitHub Pages (Settings → Pages → nhánh `main`), điền link vào `prototype-link.md`
- [ ] **Trước buổi học:** hẹn P3 (đã đồng ý thử ở ngày 17)
- [ ] Chặng 3: điền cột **Option C** trong bảng Human–AI Decision Table
- [ ] Chặng 4: dựng `prototype/option-c.html`. Gợi ý luồng: thông báo "21:30 · Đã tạo 5 việc và đặt nhắc từ ghi chú hôm nay" → danh sách việc đã tạo kèm giờ nhắc, nguồn, độ tự tin → sửa, bỏ từng mục, hoặc "Hoàn tác tất cả" → có chỗ tắt chế độ tự quét
- [ ] Chặng 6: test với P3 theo thứ tự **C → A → B**, điền `prototype-feedback-2A202603888.md`
- [ ] Sau buổi học: README mục 4 và tóm tắt phiên test ở mục 5

#### Việc chung (cả nhóm, trên lớp)
- [ ] Chặng 1 (15 phút): đọc Insight Summary, chốt Hypothesis Problem và ẩn số (README mục 2)
- [ ] Chặng 2 (20 phút): chốt 3 option, Comparison Contract, Distance Check
- [ ] Chặng 3 (30 phút): chốt điểm tương tác then chốt, rà bảng 4 trụ cột
- [ ] Chặng 4, phút 0–10: chốt dữ liệu mẫu (`fixture.js`) trước khi chia nhau dựng
- [ ] Chặng 4, phút 65–75: bấm thử chéo (Thịnh thử B và C, Văn thử A và C, Bảo thử A và B)
- [ ] Chặng 4, phút 75–80: kiểm tra link mở được, nút reset chạy
- [ ] Chặng 5 (15 phút): rà `test-script.md`
- [ ] Chặng 6, 20 phút cuối: điền `group-feedback-synthesis.md`, chốt **một** Next Change và Still Unproven
- [ ] README mục 5 (bảng tổng hợp) và mục 6 (tóm tắt AI log)
- [ ] Kiểm tra checklist nộp bài, mỗi người dán link repo vào Lab Submission trước 23:59 ngày 3/12

---

## 2. Lịch 240 phút trên lớp

| Chặng | Thời gian | Chung / Riêng |
| :--- | :--- | :--- |
| 1. Khoá giả thuyết | 15 phút | Chung |
| 2. Chọn 3 option | 20 phút | Chung |
| 3. Human–AI Design Pass | 30 phút | Chung, mỗi người dẫn cột option của mình |
| 4. Dựng prototype | 80 phút | 10 phút đầu chung, 55 phút riêng, 10 phút thử chéo, 5 phút cuối chung |
| 5. Chuẩn bị test | 15 phút | Chung |
| 6. Test và tổng hợp | 80 phút | 60 phút test riêng (3 phiên × 20 phút), 20 phút tổng hợp chung |

## 3. Cách lấy và đẩy code

```bash
git pull
```

Sửa xong file của mình thì chạy lần lượt:

```bash
git add <file của mình>
```

```bash
git commit -m "mô tả ngắn"
```

```bash
git pull --rebase
```

```bash
git push
```

Chỉ `git add` file mình sửa, tránh đè lên file của người khác.
