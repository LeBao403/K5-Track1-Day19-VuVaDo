# Hướng dẫn Chặng 3 · Human–AI Design Pass

**Thời gian:** 30 phút · **Loại:** mỗi người điền cột option của mình, sau đó cả nhóm rà chung
**Viết vào đâu:** `three-option-design-sheet.md`, mục **4.2 Human–AI Decision Table**
Repo: https://github.com/LeBao403/K5-Track1-Day19-VuVaDo

---

## 1. Chặng 3 là gì?

Chặng 2 đã chốt **3 cách giải**. Chặng 3 là thiết kế kỹ **đúng một khoảnh khắc quan trọng nhất** của mỗi cách, không vẽ cả app.

Ở case mình, khoảnh khắc đó là:
> **Lúc 7 ghi chú trong ngày biến thành danh sách việc có hạn, và người dùng quyết định danh sách đó đúng hay sai.**

Mỗi người trả lời **4 câu hỏi (4 trụ cột)** cho option của mình. Những gì viết ở đây sẽ thành **những thứ phải có trên màn hình** ở Chặng 4.

## 2. Ai làm gì

| Người | Việc | Ở đâu |
| :--- | :--- | :--- |
| Thịnh | Điền cột **Option A** | mục 4.2 |
| Văn | Điền cột **Option B** | mục 4.2 |
| Bảo | Điền cột **Option C** | mục 4.2 |
| Cả nhóm | Chốt mục 4.1 (điểm tương tác then chốt) và đoạn "Cái giá khi AI sai" (đã có bản nháp) | mục 4.1, dưới bảng 4.2 |
| Cả nhóm | Rà cả bảng theo checklist Gate 3 ở mục 6 | |

Nhắc lại 3 option:

| Option | Cách hoạt động |
| :--- | :--- |
| A (Thịnh) | Người dùng tự đánh dấu ghi chú nào là việc và chọn hạn. AI chỉ gợi ý hạn khi được bấm hỏi |
| B (Văn) | Người dùng bấm "Rà việc hôm nay". AI soạn danh sách nháp, người dùng duyệt từng mục (Giữ / Sửa / Bỏ) rồi mới lưu |
| C (Bảo) | 21:30 AI tự quét, tự tạo danh sách và đặt nhắc. Người dùng xem lại, sửa, bỏ hoặc hoàn tác |

## 3. Bốn trụ cột, giải thích dễ hiểu

### Trụ cột 1 · Expectation (kỳ vọng)
**Hỏi:** trước khi dùng, người dùng có hiểu đúng AI làm được gì và **không** làm được gì không? Màn hình nói điều đó ở đâu?

- Người dùng hay tưởng AI thông minh hơn thực tế, rồi tin luôn kết quả.
- Viết ra: một dòng chữ, nhãn hoặc tiêu đề nào trên màn hình cho người dùng biết giới hạn của AI.

### Trụ cột 2 · Role & Agency (phân vai)
**Hỏi:** người làm bước nào, AI làm bước nào? Ở khoảnh khắc then chốt, AI làm theo mức nào, và vì sao?

| Mức | Nghĩa | Dùng khi |
| :--- | :--- | :--- |
| **Act** | AI tự làm luôn | Rủi ro thấp, AI rất chắc |
| **Ask** | AI hỏi người dùng trước khi làm | Việc có ảnh hưởng đáng kể |
| **Don't Act** | AI không đụng vào, người tự quyết | Việc nhạy cảm hoặc rủi ro cao |

Viết thêm **cái giá khi AI sai** với option của mình: người dùng mất gì? Lỗi đó có dễ nhìn ra không?

### Trụ cột 3 · Evidence & Uncertainty (minh chứng và độ không chắc chắn)
**Hỏi:** AI cho người dùng thấy nó dựa vào đâu? Khi AI không chắc thì màn hình báo thế nào?

- Minh chứng: hiện ghi chú gốc, giờ ghi, loại ghi chú (ảnh, ghi âm…) mà AI dùng để rút ra việc.
- Không chắc chắn: nhãn độ tự tin, viền vàng, câu "Chưa rõ hạn, bạn kiểm tra lại".

### Trụ cột 4 · Control & Recovery (kiểm soát và phục hồi)
**Hỏi:** người dùng sửa, bỏ, dừng, hoàn tác bằng nút nào? Khi AI sai hoàn toàn, người dùng quay về làm tay ra sao mà không mất dữ liệu?

Các nút thường gặp: **Xem trước · Sửa · Bỏ · Dừng · Hoàn tác**. Không cần đủ tất cả, nhưng option nào cũng phải có **ít nhất một đường sửa hoặc quay lại**.

## 4. Dữ liệu cần nhớ khi thiết kế

"AI" trong prototype là kết quả viết sẵn (`prototype/fixture.js`, phần `aiTasks`). Nó nhận đúng 4 việc nhưng **cố ý sai 2 chỗ**:

1. Đưa nhầm ghi chú **"Sữa, trứng, mì gói"** vào danh sách, độ tự tin **thấp**.
2. **Bài tập chương 3** không có hạn, AI ghi **"Chưa rõ hạn"**.

Thiết kế của bạn phải trả lời được: **người dùng sẽ phát hiện và sửa 2 chỗ này bằng cách nào?** Đây là điểm quan sát quan trọng nhất khi test.

Với Option A, AI không tự đưa ra danh sách, nên 2 lỗi trên chỉ xuất hiện nếu người dùng bấm "Gợi ý hạn" cho bài tập chương 3 (AI phải báo không tìm thấy hạn).

## 5. Gợi ý trọng tâm cho từng người

Đây chỉ là gợi ý chỗ cần nghĩ kỹ, **mỗi người tự quyết định và tự viết**.

| Người | Trụ cột cần nghĩ kỹ nhất | Câu hỏi nên tự hỏi |
| :--- | :--- | :--- |
| Thịnh (A) | Expectation, Role & Agency | Người dùng có hiểu "Gợi ý hạn" chỉ là gợi ý không? Nếu người dùng **quên đánh dấu** một việc thì sao? AI có được nhắc không, hay tuyệt đối không can thiệp? |
| Văn (B) | Evidence | Danh sách nháp cho thấy ghi chú gốc thế nào? Độ tự tin thấp và "chưa rõ hạn" hiện ra sao để người dùng thấy ngay? Nếu người dùng bấm Lưu mà không đọc thì sao? |
| Bảo (C) | Control & Recovery | Hoàn tác toàn bộ ra sao? Tắt chế độ tự quét ở đâu? Người dùng có biết AI đã đọc cả ảnh và ghi âm không (quyền riêng tư)? |

## 6. Checklist Gate 3 (cả nhóm rà trước khi sang Chặng 4)

- [ ] Cả 3 cột đều ghi rõ **người làm gì, AI làm gì**
- [ ] Mỗi option ghi rõ AI **Act, Ask hay Don't Act** ở khoảnh khắc then chốt, kèm lý do
- [ ] Mức AI tự làm **tương xứng với rủi ro**: option AI tự làm nhiều (C) phải có kiểm soát mạnh nhất
- [ ] Option nào cũng có **ít nhất một đường sửa hoặc hoàn tác** khi AI sai
- [ ] B và C cho thấy **nguồn** và **độ không chắc chắn** cho từng việc
- [ ] Đã trả lời người dùng phát hiện **2 lỗi cố ý** bằng cách nào
- [ ] Mọi thứ viết ra đều **làm được trong 2–3 màn hình** ở Chặng 4

🚩 **Dấu hiệu trượt:** AI tự làm việc quan trọng nhưng người dùng không biết vì sao, không có nút dừng, không sửa được, không quay lại được.

## 7. Cách viết vào bảng

- Mỗi ô viết **1–3 câu ngắn**, cụ thể tới mức nhìn vào là biết màn hình phải có gì.
- Ghi tên nút, nhãn, câu chữ cụ thể nếu đã nghĩ ra.
- Sửa xong:

```bash
git pull
```

```bash
git add three-option-design-sheet.md
```

```bash
git commit -m "chang 3: cot option X"
```

```bash
git pull --rebase
```

```bash
git push
```

- Ba người cùng sửa một file, nên **luôn `git pull` trước khi sửa và trước khi push**. Nếu bị conflict thì chỉ giữ phần cột của mình, không xoá cột người khác.
- Dùng AI để nghĩ hoặc viết cột của mình thì tự thêm một dòng vào `ai-support-log.md`.
