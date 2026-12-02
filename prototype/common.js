// Hàm dùng chung cho cả 3 option.

// Icon nét mảnh dùng chung (layout theo Figma "System chung").
var ICONS = {
  menu: '<path d="M3 6h14M3 10h9M3 14h14"/>',
  bell: '<path d="M10 3.5a4 4 0 0 0-4 4v2.8L4.5 13h11L14 10.3V7.5a4 4 0 0 0-4-4z"/><path d="M8.5 15.5a1.5 1.5 0 0 0 3 0"/>',
  search: '<circle cx="9" cy="9" r="5.5"/><path d="M13 13l4 4"/>',
  home: '<path d="M3.5 9.5 10 4l6.5 5.5V16a1 1 0 0 1-1 1H12v-4.5H8V17H4.5a1 1 0 0 1-1-1z"/>',
  check: '<path d="M4 10.5l3.5 3.5L16 6"/>',
  gear: '<circle cx="10" cy="10" r="2.5"/><path d="M10 3v2M10 15v2M3 10h2M15 10h2M5 5l1.4 1.4M13.6 13.6 15 15M5 15l1.4-1.4M13.6 6.4 15 5"/>',
  plus: '<path d="M10 4v12M4 10h12"/>'
};
function icon(name) {
  return '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true">' + ICONS[name] + '</svg>';
}

// Vẽ danh sách 7 ghi chú trong ngày (màn hình bối cảnh chung) vào phần tử có id cho trước:
// một thẻ tóm tắt ngày, rồi lưới 2 cột.
// opts.extra(note) có thể trả về HTML thêm vào cuối mỗi thẻ ghi chú (ví dụ nút đánh dấu ở Option A).
function renderNotes(containerId, opts) {
  opts = opts || {};
  var el = document.getElementById(containerId);
  if (!el) return;
  var notes = window.FIXTURE.notes;
  var count = function (type) { return notes.filter(function (n) { return n.type === type; }).length; };
  var hero = '<div class="day-hero">' +
    '<div class="small">' + window.FIXTURE.dayLabel + '</div>' +
    '<b>💡 ' + notes.length + ' ghi chú ghi vội hôm nay</b>' +
    '<div>' + count("text") + ' ghi chú chữ · ' + count("image") + ' ảnh chụp · ' + count("voice") + ' ghi âm · ' + count("link") + ' link</div>' +
    '</div>';
  el.innerHTML = hero + '<div class="note-grid">' + notes.map(function (n) {
    return '<div class="card note ' + n.type + '" id="note-' + n.id + '">' +
      '<div class="meta"><span>' + n.time + '</span><span class="tag">' + n.typeLabel + '</span></div>' +
      '<div class="title">' + n.title + '</div>' +
      '<div class="content">' + n.content + '</div>' +
      (opts.extra ? opts.extra(n) : '') +
      '</div>';
  }).join('') + '</div>';
}

function findNote(id) {
  return window.FIXTURE.notes.find(function (n) { return n.id === id; });
}

// Dải ngày trong tuần, ngày đang xem là 2/12.
var WEEK = [28, 29, 30, 1, 2, 3, 4, 5, 6];
var WEEK_SELECTED = 2;

// Vẽ phần đầu chung: thanh tiêu đề, ô tìm, dải ngày. Đồng thời gắn tab bar vào cuối .app.
// Tìm kiếm, dải ngày và tab bar chỉ để dựng bối cảnh, không bấm được.
function renderTopbar(containerId, optionLabel) {
  var el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML =
    '<div class="topbar-row">' +
      '<span class="icon-btn">' + icon("menu") + '</span>' +
      '<div class="topbar-title"><h1>Ghi chú hôm nay</h1><div class="sub">' +
        window.FIXTURE.dayLabel + ' · ' + window.FIXTURE.nowLabel + '</div></div>' +
      '<span class="icon-btn">' + icon("bell") + '</span>' +
    '</div>' +
    (optionLabel ? '<div class="topbar-label"><span class="tag">' + optionLabel + '</span></div>' : '') +
    '<div class="search" aria-hidden="true"><span>Tìm trong ghi chú</span>' + icon("search") + '</div>' +
    '<div class="day-strip" aria-hidden="true">' + WEEK.map(function (d) {
      return '<span class="day' + (d === WEEK_SELECTED ? ' selected' : '') + '">' + d + '</span>';
    }).join('') + '</div>';
  renderTabbar();
}

function renderTabbar() {
  var app = document.querySelector(".app");
  if (!app || app.querySelector(".tabbar")) return;
  var bar = document.createElement("div");
  bar.className = "tabbar";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML =
    '<span class="tab active">' + icon("home") + '</span>' +
    '<span class="tab">' + icon("check") + '</span>' +
    '<span class="fab">' + icon("plus") + '</span>' +
    '<span class="tab">' + icon("bell") + '</span>' +
    '<span class="tab">' + icon("gear") + '</span>';
  var gap = document.createElement("div");
  gap.className = "tabbar-gap";
  app.appendChild(gap);
  app.appendChild(bar);
}

// Khung .app cuộn bên trong, nên window.scrollTo(0, 0) khi đổi màn hình (các option đang gọi) phải cuộn cả khung.
(function () {
  var base = window.scrollTo.bind(window);
  window.scrollTo = function (x, y) {
    base.apply(null, arguments);
    var app = document.querySelector(".app");
    if (app && x === 0 && y === 0) app.scrollTop = 0;
  };
})();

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
