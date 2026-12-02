// Hàm dùng chung cho cả 3 option.

// Vẽ danh sách 7 ghi chú trong ngày (màn hình bối cảnh chung) vào phần tử có id cho trước.
// opts.extra(note) có thể trả về HTML thêm vào cuối mỗi thẻ ghi chú (ví dụ nút đánh dấu ở Option A).
function renderNotes(containerId, opts) {
  opts = opts || {};
  var el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = window.FIXTURE.notes.map(function (n) {
    return '<div class="card note ' + n.type + '" id="note-' + n.id + '">' +
      '<div class="meta"><span>' + n.time + '</span><span class="tag">' + n.typeLabel + '</span></div>' +
      '<div class="title">' + n.title + '</div>' +
      '<div class="content">' + n.content + '</div>' +
      (opts.extra ? opts.extra(n) : '') +
      '</div>';
  }).join('');
}

function findNote(id) {
  return window.FIXTURE.notes.find(function (n) { return n.id === id; });
}

// Vẽ thanh tiêu đề chung.
function renderTopbar(containerId, optionLabel) {
  var el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = '<div><h1>Ghi chú hôm nay</h1><div class="sub">' +
    window.FIXTURE.dayLabel + ' · ' + window.FIXTURE.nowLabel + '</div></div>' +
    (optionLabel ? '<span class="tag">' + optionLabel + '</span>' : '');
}

// Đưa prototype về trạng thái ban đầu cho tester tiếp theo.
function resetPrototype() {
  try { sessionStorage.clear(); } catch (e) {}
  window.location.reload();
}

// Nhãn độ tự tin của AI: level là "cao" / "trung bình" / "thấp".
function confidenceBadge(level) {
  var cls = level === "cao" ? "badge-high" : (level === "thấp" ? "badge-low" : "badge-mid");
  return '<span class="badge ' + cls + '">Độ tự tin: ' + level + '</span>';
}

// Trích ghi chú gốc làm minh chứng. Bấm vào để mở hoặc đóng nội dung đầy đủ.
function sourceHtml(noteId) {
  var n = findNote(noteId);
  if (!n) return '';
  return '<div class="src" onclick="this.querySelector(\'.full\').classList.toggle(\'hidden\')">' +
    'Từ ghi chú ' + n.time + ' · ' + n.typeLabel + ' (bấm để xem)' +
    '<div class="full hidden">' + n.content + '</div></div>';
}
