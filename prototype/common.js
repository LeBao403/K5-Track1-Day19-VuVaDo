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
    '<b>' + notes.length + ' ghi chú ghi vội hôm nay</b>' +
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

// Ngày đang xem trong bản thử (khớp fixture: tối thứ Tư 2/12/2026)
var VIEW_DATE = { y: 2026, m: 11, d: 2 };          // m: 0 = tháng 1
var NOTE_DAYS = { "2026-11-2": true };             // ngày có ghi chú (chấm dưới số ngày trong lịch)
var WEEKDAYS = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

ICONS.calendar = '<rect x="3.5" y="4.5" width="13" height="12" rx="2.5"/><path d="M3.5 8.5h13M7 3v3M13 3v3"/>';
ICONS.chevronDown = '<path d="M6 8l4 4 4-4"/>';
ICONS.chevronLeft = '<path d="M12 5l-5 5 5 5"/>';
ICONS.chevronRight = '<path d="M8 5l5 5-5 5"/>';
ICONS.note = '<path d="M5 3.5h7l3 3V16a.5.5 0 0 1-.5.5h-9.5A.5.5 0 0 1 4.5 16V4a.5.5 0 0 1 .5-.5z"/><path d="M7.5 9h5M7.5 12h5"/>';

function dateLabel() {
  var dt = new Date(VIEW_DATE.y, VIEW_DATE.m, VIEW_DATE.d);
  return WEEKDAYS[dt.getDay()] + ", " + VIEW_DATE.d + " tháng " + (VIEW_DATE.m + 1);
}

// Thanh trạng thái điện thoại (giờ, Dynamic Island, sóng, wifi, pin), ghim đầu màn hình.
function renderStatusbar() {
  var app = document.querySelector(".app");
  if (!app || app.querySelector(".statusbar")) return;
  var bar = document.createElement("div");
  bar.className = "statusbar";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML =
    '<span class="sb-time">' + window.FIXTURE.nowLabel + '</span>' +
    '<span class="sb-island"></span>' +
    '<span class="sb-icons">' +
      '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>' +
      '<svg viewBox="0 0 16 12"><path d="M8 11.5 5.6 8.9a3.4 3.4 0 0 1 4.8 0zM3.4 6.7a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0zM1 4.3a9.9 9.9 0 0 1 14 0l-1.4 1.4a7.9 7.9 0 0 0-11.2 0z"/></svg>' +
      '<span class="sb-battery"><span></span></span>' +
    '</span>';
  app.insertBefore(bar, app.firstChild);
}

// Vẽ phần đầu chung: thanh trạng thái, tiêu đề lớn, nút chọn ngày (mở lịch), ô tìm kiếm.
// Đồng thời gắn tab bar và vạch home vào cuối .app.
// Ô tìm kiếm và tab bar chỉ để dựng bối cảnh, không bấm được. Lịch bấm được.
function renderTopbar(containerId, optionLabel) {
  var el = document.getElementById(containerId);
  if (!el) return;
  renderStatusbar();
  el.innerHTML =
    '<div class="topbar-row">' +
      '<h1>Ghi chú</h1>' +
      (optionLabel ? '<span class="tag topbar-option">' + optionLabel + '</span>' : '') +
    '</div>' +
    '<button type="button" class="date-btn" onclick="openCalendar()" aria-haspopup="dialog">' +
      icon("calendar") + '<span id="date-label">' + dateLabel() + '</span>' + icon("chevronDown") +
    '</button>' +
    '<div class="search" aria-hidden="true">' + icon("search") + '<span>Tìm trong ghi chú</span></div>';
  renderTabbar();
}

function renderTabbar() {
  var app = document.querySelector(".app");
  if (!app || app.querySelector(".tabbar")) return;
  var bar = document.createElement("div");
  bar.className = "tabbar";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML =
    '<span class="tab active">' + icon("note") + '<small>Ghi chú</small></span>' +
    '<span class="tab">' + icon("check") + '<small>Việc</small></span>' +
    '<span class="tab">' + icon("bell") + '<small>Nhắc</small></span>' +
    '<span class="tab">' + icon("gear") + '<small>Cài đặt</small></span>' +
    '<span class="home-indicator"></span>';
  var gap = document.createElement("div");
  gap.className = "tabbar-gap";
  app.appendChild(gap);
  app.appendChild(bar);
}

// ---------- Lịch chọn ngày (bottom sheet trong khung điện thoại) ----------
var calMonth = { y: VIEW_DATE.y, m: VIEW_DATE.m };
var calMode = "view";          // "view": xem ghi chú theo ngày · "due": chọn hạn cho một việc
var dueTarget = null;          // ô nhập hạn đang được chọn ngày
var dueSelected = null;        // {y, m, d} của hạn hiện tại (nếu có)

var SHORT_WEEKDAYS = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
var dueTime = "";             // giờ của hạn, "" = không chọn giờ
var TIME_PRESETS = ["08:00", "12:00", "17:00", "21:00", "23:59"];
function dueLabel(y, m, d, t) {
  return SHORT_WEEKDAYS[new Date(y, m, d).getDay()] + " " + d + "/" + (m + 1) + "/" + y + (t ? " · " + t : "");
}
// Đọc hạn dạng "Thứ Sáu 4/12" hoặc "5/12" để tô sẵn trên lịch
function parseDue(text) {
  var mt = /(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?/.exec(text || "");
  if (!mt) return null;
  var tm = /(\d{1,2}:\d{2})/.exec(text);
  return { y: mt[3] ? parseInt(mt[3], 10) : VIEW_DATE.y, m: parseInt(mt[2], 10) - 1, d: parseInt(mt[1], 10), t: tm ? tm[1] : "" };
}

// Mở lịch để chọn hạn cho ô nhập (dùng cho mọi ô id bắt đầu bằng "due-")
function openDuePicker(input) {
  dueTarget = input;
  dueSelected = parseDue(input.value);
  dueTime = dueSelected ? dueSelected.t : "";
  calMode = "due";
  openCalendar(true);
}

function openCalendar(keepMode) {
  var app = document.querySelector(".app");
  if (!app) return;
  if (keepMode !== true) { calMode = "view"; dueTarget = null; dueSelected = null; }
  var base = calMode === "due" && dueSelected ? dueSelected : VIEW_DATE;
  calMonth = { y: base.y, m: base.m };
  var sheet = document.getElementById("cal-sheet");
  if (!sheet) {
    sheet = document.createElement("div");
    sheet.id = "cal-sheet";
    sheet.className = "cal-overlay";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-label", "Chọn ngày");
    sheet.onclick = function (e) { if (e.target === sheet) closeCalendar(); };
    document.body.appendChild(sheet);
  }
  // Phủ đúng màn hình điện thoại
  var r = app.getBoundingClientRect(), cs = getComputedStyle(app), bw = parseFloat(cs.borderTopWidth) || 0;
  sheet.style.top = (r.top + bw) + "px"; sheet.style.left = (r.left + bw) + "px";
  sheet.style.width = (r.width - 2 * bw) + "px"; sheet.style.height = (r.height - 2 * bw) + "px";
  sheet.style.borderRadius = Math.max(0, (parseFloat(cs.borderTopLeftRadius) || 0) - bw) + "px";
  renderCalendar();
  sheet.classList.add("open");
}

function closeCalendar() {
  var sheet = document.getElementById("cal-sheet");
  if (sheet) sheet.classList.remove("open");
}

function setDueTime(t) {
  dueTime = t;
  if (dueSelected) dueSelected.t = t;
  renderCalendar();
}

function applyDue() {
  if (dueTarget && dueSelected) {
    dueTarget.value = dueLabel(dueSelected.y, dueSelected.m, dueSelected.d, dueTime);
    dueTarget.dispatchEvent(new Event("input", { bubbles: true }));
    dueTarget.dispatchEvent(new Event("change", { bubbles: true }));
  }
  closeCalendar();
}

function clearDue() {
  if (dueTarget) {
    dueTarget.value = "";
    dueTarget.dispatchEvent(new Event("input", { bubbles: true }));
    dueTarget.dispatchEvent(new Event("change", { bubbles: true }));
  }
  closeCalendar();
}

// Ô nhập hạn (id "due-…", kiểu chữ) không cho gõ tay: bấm vào là mở lịch chọn ngày
document.addEventListener("click", function (e) {
  var el = e.target;
  if (el && el.tagName === "INPUT" && el.type === "text" && /^due-/.test(el.id)) {
    e.preventDefault();
    el.readOnly = true;
    el.blur();
    openDuePicker(el);
  }
});
document.addEventListener("focusin", function (e) {
  var el = e.target;
  if (el && el.tagName === "INPUT" && el.type === "text" && /^due-/.test(el.id)) {
    el.readOnly = true;
    el.classList.add("due-field");
    if (!el.placeholder || /ví dụ/.test(el.placeholder)) el.placeholder = "Chọn hạn trên lịch";
  }
});

function shiftMonth(delta) {
  calMonth.m += delta;
  if (calMonth.m < 0) { calMonth.m = 11; calMonth.y--; }
  if (calMonth.m > 11) { calMonth.m = 0; calMonth.y++; }
  renderCalendar();
}

function pickDay(d) {
  if (calMode === "due") {
    dueSelected = { y: calMonth.y, m: calMonth.m, d: d, t: dueTime };
    renderCalendar();
    return;
  }
  var key = calMonth.y + "-" + calMonth.m + "-" + d;
  var msg = document.getElementById("cal-msg");
  if (!NOTE_DAYS[key]) {
    // Bản thử chỉ có ghi chú của ngày 2/12
    msg.textContent = "Không có ghi chú nào ngày " + d + "/" + (calMonth.m + 1) + ".";
    msg.classList.remove("hidden");
    return;
  }
  VIEW_DATE = { y: calMonth.y, m: calMonth.m, d: d };
  var lbl = document.getElementById("date-label");
  if (lbl) lbl.textContent = dateLabel();
  closeCalendar();
}

function renderCalendar() {
  var sheet = document.getElementById("cal-sheet");
  var first = new Date(calMonth.y, calMonth.m, 1);
  var days = new Date(calMonth.y, calMonth.m + 1, 0).getDate();
  var lead = (first.getDay() + 6) % 7;                // tuần bắt đầu từ Thứ Hai
  var cells = "";
  for (var i = 0; i < lead; i++) cells += '<span class="cal-cell empty"></span>';
  var todayNum = VIEW_DATE.y * 10000 + VIEW_DATE.m * 100 + VIEW_DATE.d;
  for (var d = 1; d <= days; d++) {
    var key = calMonth.y + "-" + calMonth.m + "-" + d;
    var past = calMode === "due" && (calMonth.y * 10000 + calMonth.m * 100 + d) < todayNum;
    var ref = calMode === "due" ? dueSelected : VIEW_DATE;
    var sel = !!ref && calMonth.y === ref.y && calMonth.m === ref.m && d === ref.d;
    var today = calMonth.y === VIEW_DATE.y && calMonth.m === VIEW_DATE.m && d === VIEW_DATE.d;
    cells += '<button type="button" class="cal-cell' + (sel ? ' selected' : '') + (calMode === "due" && today ? ' today' : '') +
      (calMode === "view" && NOTE_DAYS[key] ? ' has-notes' : '') + (past ? ' past' : '') +
      '"' + (past ? ' disabled aria-disabled="true"' : ' onclick="pickDay(' + d + ')"') + '>' + d + '</button>';
  }
  // Luôn đủ 6 hàng để bảng lịch không cao thấp theo tháng
  for (var k = lead + days; k < 42; k++) cells += '<span class="cal-cell empty"></span>';
  sheet.innerHTML =
    '<div class="cal-panel">' +
      '<div class="cal-grabber"></div>' +
      '<div class="cal-head">' +
        '<button type="button" class="cal-nav"' + (calMode === "due" && calMonth.y === VIEW_DATE.y && calMonth.m === VIEW_DATE.m ? ' disabled' : ' onclick="shiftMonth(-1)"') + ' aria-label="Tháng trước">' + icon("chevronLeft") + '</button>' +
        '<b>' + (calMode === "due" ? 'Chọn hạn · ' : '') + 'Tháng ' + (calMonth.m + 1) + ', ' + calMonth.y + '</b>' +
        '<button type="button" class="cal-nav" onclick="shiftMonth(1)" aria-label="Tháng sau">' + icon("chevronRight") + '</button>' +
      '</div>' +
      '<div class="cal-grid cal-week">' + ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map(function (w) { return '<span>' + w + '</span>'; }).join("") + '</div>' +
      '<div class="cal-grid">' + cells + '</div>' +
      '<div id="cal-msg" class="cal-msg hidden"></div>' +
      (calMode === "due"
        ? '<div class="cal-time">' +
            '<div class="cal-time-head"><span>Giờ</span><input type="time" class="cal-time-input" value="' + dueTime + '" onchange="setDueTime(this.value)" aria-label="Chọn giờ khác"></div>' +
            '<div class="cal-chips">' +
              '<button type="button" class="cal-chip' + (dueTime === "" ? ' on' : '') + '" onclick="setDueTime(\'\')">Không giờ</button>' +
              TIME_PRESETS.map(function (t) {
                return '<button type="button" class="cal-chip' + (dueTime === t ? ' on' : '') + '" onclick="setDueTime(\'' + t + '\')">' + t + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div class="cal-summary">' + (dueSelected ? 'Hạn: <b>' + dueLabel(dueSelected.y, dueSelected.m, dueSelected.d, dueTime) + '</b>' : 'Chọn một ngày làm hạn · hôm nay là ' + VIEW_DATE.d + '/' + (VIEW_DATE.m + 1) + '/' + VIEW_DATE.y) + '</div>' +
          '<div class="cal-actions"><button type="button" class="cal-clear" onclick="clearDue()">Xoá hạn</button>' +
          '<button type="button" class="btn-primary cal-done"' + (dueSelected ? ' onclick="applyDue()"' : ' disabled') + '>Xong</button></div>'
        : '<div class="cal-legend"><span class="cal-dot"></span> Ngày có ghi chú</div>' +
          '<button type="button" class="btn-primary cal-done" onclick="closeCalendar()">Xong</button>') +
    '</div>';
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

// Thu nhỏ cả điện thoại cho vừa cửa sổ, giữ đúng cân đối (màn hình dựng ở 393 × 852 như iPhone 15).
function fitPhone() {
  if (window.innerWidth <= 480) { document.documentElement.style.setProperty("--phone-zoom", 1); return; }
  var z = Math.min(1, (window.innerHeight - 100) / 876, (window.innerWidth - 32) / 417);
  document.documentElement.style.setProperty("--phone-zoom", Math.max(0.5, z).toFixed(3));
}
fitPhone();
window.addEventListener("resize", function () { fitPhone(); closeCalendar(); });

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
