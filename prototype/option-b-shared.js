// Shared logic for the 3 Option B variants (B1, B2, B3).
// Mechanism: user triggers the review, AI drafts a list, nothing is saved until the user approves.
// Each variant defines renderReview(); everything else lives here.

var IGNORE_REASON = { n5: "Link để đọc, không có việc cụ thể", n7: "Ý tưởng, không có việc cụ thể" };

// decision: null (chưa duyệt) | "keep" | "drop"
var tasks, ignored, savedList = [];

// Build a fresh AI draft from the fixture (also used by "Dừng rà" to discard everything).
function resetDraft() {
  tasks = window.FIXTURE.aiTasks.map(function (t) {
    return { id: t.id, source: t.source, task: t.task, due: t.due, dueKnown: t.dueKnown,
             confidence: t.confidence, from: t.from, origin: "ai", decision: null, editing: false };
  });
  ignored = window.FIXTURE.notes.filter(function (n) {
    return !tasks.some(function (t) { return t.source === n.id; });
  });
}
resetDraft();

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function findTask(id) { return tasks.find(function (t) { return t.id === id; }); }

function showScreen(id) {
  ["screen-context", "screen-loading", "screen-review", "screen-done"].forEach(function (s) {
    document.getElementById(s).classList.toggle("hidden", s !== id);
  });
  if (id === "screen-review") renderReview();
  if (id === "screen-done") renderDone();
  window.scrollTo(0, 0);
}

function startScan() {
  showScreen("screen-loading");
  setTimeout(function () { showScreen("screen-review"); }, 900);
}

function badgeHtml(t) {
  return t.origin === "ai" ? confidenceBadge(t.confidence) : '<span class="badge badge-user">Bạn tự thêm</span>';
}
function fromHtml(t) {
  return t.from ? '<div class="muted" style="font-size:var(--fs-sm)">' + esc(t.from) + '</div>' : '';
}
function dueHtml(t) {
  return t.dueKnown && t.due
    ? '<div class="due">Hạn: <b>' + esc(t.due) + '</b></div>'
    : '<div class="warn" style="margin-top:var(--sp-2)">Chưa rõ hạn, bạn đặt hạn giúp.</div>';
}

function editFormHtml(t) {
  return '<div class="edit-form">' +
    '<input type="text" id="name-' + t.id + '" value="' + esc(t.task) + '" aria-label="Tên việc">' +
    '<input type="text" id="due-' + t.id + '" value="' + esc(t.due || "") + '" placeholder="Hạn, ví dụ: Thứ Sáu 4/12" aria-label="Hạn">' +
    '<div class="row"><button class="btn-small btn-primary" onclick="saveEdit(\'' + t.id + '\')">Lưu sửa</button>' +
    '<button class="btn-small" onclick="cancelEdit(\'' + t.id + '\')">Huỷ</button></div></div>';
}
function startEdit(id) { findTask(id).editing = true; renderReview(); focusEdit(id); }
function cancelEdit(id) {
  var t = findTask(id);
  t.editing = false;
  if (t.origin === "user" && !t.task) tasks = tasks.filter(function (x) { return x.id !== id; });
  renderReview();
}
// Editing a task means the user wants to keep it.
function saveEdit(id) {
  var t = findTask(id);
  t.task = document.getElementById("name-" + id).value.trim() || t.task;
  var due = document.getElementById("due-" + id).value.trim();
  t.due = due; t.dueKnown = !!due;
  t.decision = "keep"; t.editing = false;
  renderReview();
}
function focusEdit(id) {
  var el = document.getElementById("name-" + id);
  if (el) el.focus();
}

function ignoredHtml() {
  if (!ignored.length) return '<p class="muted">Không còn ghi chú nào bị bỏ qua.</p>';
  return ignored.map(function (n) {
    return '<div class="card"><div class="muted" style="font-size:var(--fs-xs)">' + n.time + ' · ' + n.typeLabel + '</div>' +
      '<div>' + n.content + '</div>' +
      '<div class="muted" style="font-size:var(--fs-sm);margin-top:var(--sp-1)">Lý do: ' + (IGNORE_REASON[n.id] || "Không giống việc cần làm") + '</div>' +
      '<button class="btn-small" style="margin-top:var(--sp-2)" onclick="addFromIgnored(\'' + n.id + '\')">Thêm thành việc</button></div>';
  }).join("");
}
function addFromIgnored(noteId) {
  var n = findNote(noteId);
  tasks.push({ id: "u" + noteId, source: noteId, task: n.content, due: "", dueKnown: false,
               confidence: "", from: "", origin: "user", decision: "keep", editing: true });
  ignored = ignored.filter(function (x) { return x.id !== noteId; });
  renderReview();
  focusEdit("u" + noteId);
}

function saveList() {
  savedList = tasks.filter(function (t) { return t.decision === "keep"; });
  showScreen("screen-done");
}

function renderDone() {
  var noDue = savedList.filter(function (t) { return !t.dueKnown; }).length;
  document.getElementById("done-summary").innerHTML =
    '<div class="' + (noDue ? 'warn' : 'ok') + '" role="status">Đã lưu ' + savedList.length + ' việc' +
    (noDue ? ', trong đó ' + noDue + ' việc chưa có hạn.' : ', tất cả đã có hạn.') + '</div>';
  document.getElementById("done-list").innerHTML = savedList.length ? savedList.map(function (t) {
    return '<div class="card task"><div class="name">' + esc(t.task) + '</div>' +
      (t.dueKnown ? '<div class="due">Hạn: <b>' + esc(t.due) + '</b></div>'
                  : '<div class="warn" style="margin-top:var(--sp-2)">Chưa có hạn</div>') + '</div>';
  }).join("") : '<p class="muted">Danh sách trống. Bạn đã bỏ hết các mục AI đề xuất.</p>';
}
