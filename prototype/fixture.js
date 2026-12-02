// Dữ liệu mẫu dùng chung cho cả 3 option (70% invariant).
// Không sửa riêng trong từng option: sửa ở đây để A/B/C luôn giống nhau.

window.FIXTURE = {
  dayLabel: "Thứ Tư, 2/12",
  nowLabel: "21:30",

  // 7 ghi chú ghi vội trong ngày
  notes: [
    {
      id: "n1", time: "08:40", type: "image", typeLabel: "Ảnh chụp",
      title: "Ảnh chụp tin nhắn nhóm Dự án Web",
      content: "Nhóm trưởng: \"Sửa lại giao diện trang đăng nhập cho chạy được trên điện thoại nhé, thứ 6 demo với thầy\""
    },
    {
      id: "n2", time: "10:15", type: "text", typeLabel: "Ghi chú",
      title: "Góp ý mentor",
      content: "Mentor góp ý spec: tách thành 2 phần, thêm ví dụ input/output. Gửi lại trước buổi mentoring thứ Hai"
    },
    {
      id: "n3", time: "12:30", type: "voice", typeLabel: "Ghi âm 0:18",
      title: "Ghi âm",
      content: "\"Nhớ đóng tiền ký túc xá trước ngày 5, trễ là bị phạt 50 nghìn\""
    },
    {
      id: "n4", time: "14:05", type: "text", typeLabel: "Ghi chú",
      title: "Ghi chú",
      content: "Sữa, trứng, mì gói"
    },
    {
      id: "n5", time: "15:20", type: "link", typeLabel: "Link tự gửi",
      title: "Link tự gửi",
      content: "Bài: 10 cách đọc tài liệu kỹ thuật nhanh hơn"
    },
    {
      id: "n6", time: "16:45", type: "image", typeLabel: "Ảnh chụp",
      title: "Ảnh chụp bảng lớp",
      content: "Bài tập chương 3: câu 2, 5, 7. Nộp trên LMS"
    },
    {
      id: "n7", time: "21:10", type: "text", typeLabel: "Ghi chú",
      title: "Ghi chú",
      content: "Ý tưởng: app nhắc uống nước theo giờ học"
    }
  ],

  // Kết quả "AI" dựng sẵn (canned output), dùng chung cho Option B và C.
  // Cố ý có 2 chỗ cần người dùng xử lý: n4 bị đưa nhầm (độ tự tin thấp), n6 chưa rõ hạn.
  aiTasks: [
    { id: "t1", source: "n1", task: "Sửa giao diện trang đăng nhập chạy được trên điện thoại", due: "Thứ Sáu 4/12", dueKnown: true, confidence: "cao", from: "Nhóm trưởng giao" },
    { id: "t2", source: "n2", task: "Sửa spec theo góp ý mentor (tách 2 phần, thêm ví dụ input/output)", due: "Thứ Hai 7/12", dueKnown: true, confidence: "cao", from: "Mentor giao" },
    { id: "t3", source: "n3", task: "Đóng tiền ký túc xá", due: "5/12", dueKnown: true, confidence: "cao", from: "" },
    { id: "t4", source: "n6", task: "Làm bài tập chương 3 (câu 2, 5, 7), nộp trên LMS", due: "", dueKnown: false, confidence: "trung bình", from: "" },
    { id: "t5", source: "n4", task: "Mua sữa, trứng, mì gói", due: "", dueKnown: false, confidence: "thấp", from: "" }
  ]
};
