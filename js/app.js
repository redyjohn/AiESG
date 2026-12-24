/* 畫面。只讀 chapters.js 的定義來畫欄位，資料存在 localStorage。
   不連線、不估算。 */
(function () {
  "use strict";

  var STORAGE_KEY = "tw-esg-report-writer-v1";
  var state = loadState();
  var previewQueued = false;
  var activeChapter = "1";
  var openTopics = {};
  var lastScanNames = [];
  var nextBlankIndex = 0;
  var pendingJump = null;
  var viewMode = "fill";
  var settingsOpen = basicsNeedOpen(state);
  var activeSection = "";

  function basicsNeedOpen(current) {
    if (!current) return true;
    return ESGReport.isBlank(current.companyName) || ESGReport.isBlank(current.reportYear);
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return ESGReport.emptyState(ESG_CHAPTERS);
      return ESGReport.normalizeState(JSON.parse(raw), ESG_CHAPTERS);
    } catch (error) {
      return ESGReport.emptyState(ESG_CHAPTERS);
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSaveStatus("已自動儲存於本機");
      setStatus("已自動存在這台瀏覽器（不會上傳）。");
    } catch (error) {
      setSaveStatus("無法寫入本機");
      setStatus("無法存在瀏覽器，請改按「匯出備份」。");
    }
  }

  function setStatus(text) {
    var el = document.getElementById("status");
    if (el) el.textContent = text;
  }

  function setSaveStatus(text) {
    var el = document.getElementById("saveStatus");
    if (el) el.textContent = text;
  }

  function sourceKeyFrom(target) {
    if (!target || !target.dataset) return "";
    if (target.dataset.bind === "company") return "company";
    if (target.dataset.bind === "year") return "year";
    if (target.dataset.field) return "v:" + target.dataset.field;
    if (target.dataset.checkField) return "v:" + target.dataset.checkField;
    if (target.dataset.cellTable) {
      return "c:" + target.dataset.cellTable + ":" + target.dataset.cellRow + ":" + target.dataset.cellCol;
    }
    return "";
  }

  function sourceBox(key) {
    var source = ESGReport.readSource(state, key);
    if (!source) return null;
    var box = document.createElement("p");
    box.className = "source" + (source.edited ? " edited" : "");
    box.dataset.sourceFor = key;
    var span = document.createElement("span");
    span.className = "source-text";
    span.textContent = (source.edited ? "已手動修改。原出處：" : "自動帶入，出處：") + source.locator;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "tiny secondary";
    button.dataset.clearSource = key;
    button.textContent = "清除出處";
    box.appendChild(span);
    box.appendChild(button);
    return box;
  }

  function refreshSourceNote(key) {
    var nodes = document.querySelectorAll("[data-source-for]");
    var source = ESGReport.readSource(state, key);
    Array.prototype.forEach.call(nodes, function (node) {
      if (node.dataset.sourceFor !== key) return;
      var span = node.querySelector(".source-text");
      if (!source) {
        node.hidden = true;
        return;
      }
      node.hidden = false;
      node.className = "source" + (source.edited ? " edited" : "");
      if (span) span.textContent = (source.edited ? "已手動修改。原出處：" : "自動帶入，出處：") + source.locator;
    });
  }

  function cellValue(tableId, rowId, colId) {
    var table = state.tables[tableId];
    if (!table || !table[rowId] || table[rowId][colId] == null) return "";
    return String(table[rowId][colId]);
  }

  function download(filename, content, mime) {
    var blob = new Blob([content], { type: mime });
    var link = document.createElement("a");
    var url = URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function queuePreview() {
    if (previewQueued) return;
    previewQueued = true;
    requestAnimationFrame(function () {
      previewQueued = false;
      refreshPreview();
    });
  }

  function progressLabel(count) {
    var filled = count && count.filled ? count.filled : 0;
    var total = count && count.total ? count.total : 0;
    return filled + "/" + total;
  }

  function refreshProgress() {
    if (!window.ESGReport || !ESGReport.buildProgress) return;
    var progress = ESGReport.buildProgress(ESG_CHAPTERS, state);
    document.querySelectorAll("#chapterNav [data-chapter]").forEach(function (button) {
      var chapter = null;
      ESG_CHAPTERS.forEach(function (item) {
        if (item.number === button.dataset.chapter) chapter = item;
      });
      if (!chapter) return;
      var count = button.querySelector(".ch-progress");
      if (count) count.textContent = progressLabel(progress.chapters[chapter.number]);
    });
    document.querySelectorAll("#sectionNav [data-section-jump]").forEach(function (button) {
      var section = null;
      ESG_CHAPTERS.forEach(function (chapter) {
        (chapter.sections || []).forEach(function (item) {
          if (item.id === button.dataset.sectionJump) section = item;
        });
      });
      if (!section) return;
      var name = button.querySelector(".sec-name");
      var count = button.querySelector(".sec-progress");
      if (name) name.textContent = section.code + "　" + section.title;
      if (count) count.textContent = progressLabel(progress.sections[section.id]);
      else button.textContent = section.code + "　" + section.title + "（" + progressLabel(progress.sections[section.id]) + "）";
    });
    document.querySelectorAll("details.topic").forEach(function (details) {
      var sectionId = details.id ? details.id.replace(/^sec-/, "") : "";
      var summary = details.querySelector("summary");
      if (!summary || !sectionId) return;
      var section = null;
      ESG_CHAPTERS.forEach(function (chapter) {
        (chapter.sections || []).forEach(function (item) {
          if (item.id === sectionId) section = item;
        });
      });
      if (!section) return;
      summary.textContent = section.code + "　" + section.title + "（" + progressLabel(progress.sections[section.id]) + "）";
    });
  }

  function fieldIsBlank(fieldId) {
    if (fieldId === "companyName") return ESGReport.isBlank(state.companyName);
    if (fieldId === "reportYear") return ESGReport.isBlank(state.reportYear);
    var value = state.values[fieldId];
    if (Array.isArray(value)) return value.filter(function (item) { return !ESGReport.isBlank(item); }).length === 0;
    return ESGReport.isBlank(value);
  }

  function refreshBlankMarks() {
    document.querySelectorAll("[data-required-field]").forEach(function (wrap) {
      var id = wrap.dataset.requiredField;
      var blank = fieldIsBlank(id);
      var control = wrap.querySelector("input, textarea, select, .checks");
      if (control) control.classList.toggle("is-blank", blank);
      var badge = wrap.querySelector("[data-gap-for]");
      if (badge) badge.hidden = !blank;
    });
    document.querySelectorAll("input[data-required-cell]").forEach(function (input) {
      input.classList.toggle("is-blank", ESGReport.isBlank(input.value));
    });
  }

  function setMode(mode) {
    viewMode = mode === "preview" ? "preview" : "fill";
    var app = document.getElementById("app");
    var preview = document.getElementById("preview");
    var fillBtn = document.getElementById("modeFill");
    var previewBtn = document.getElementById("modePreview");
    if (app) app.hidden = viewMode !== "fill";
    if (preview) preview.hidden = viewMode !== "preview";
    if (fillBtn) {
      fillBtn.classList.toggle("active", viewMode === "fill");
      fillBtn.setAttribute("aria-pressed", viewMode === "fill" ? "true" : "false");
    }
    if (previewBtn) {
      previewBtn.classList.toggle("active", viewMode === "preview");
      previewBtn.setAttribute("aria-pressed", viewMode === "preview" ? "true" : "false");
    }
    if (viewMode === "preview") refreshPreview();
  }

  function closeDrawer() {
    document.body.classList.remove("nav-open");
    var toggle = document.getElementById("navToggle");
    var backdrop = document.getElementById("navBackdrop");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.hidden = true;
  }

  function openScanPanel() {
    setMode("fill");
    settingsOpen = true;
    var settings = document.getElementById("reportSettings");
    if (settings) settings.open = true;
    var input = document.getElementById("scanFiles");
    var label = document.getElementById("scanFileBtn");
    var area = document.getElementById("scanArea");
    if (area) area.scrollIntoView({ block: "center" });
    if (label) label.focus();
    else if (input) input.focus();
    closeDrawer();
  }

  function scanItemText(item) {
    if (item && typeof item === "object") return item.text || "";
    return String(item == null ? "" : item);
  }

  function scanItemJump(item) {
    return item && typeof item === "object" ? item.jump : null;
  }

  function renderMissingPreview(missing) {
    var list = document.getElementById("missingPreview");
    if (!list) return;
    list.textContent = "";
    var intro = document.createElement("p");
    intro.textContent = "以下列出本次已勾選主題中，尚未填寫的必填項目。沒有勾選的主題不列入，也不視為缺漏。空白的數字就是待補。";
    list.appendChild(intro);
    var reminder = document.createElement("p");
    reminder.textContent = "提醒：" + missing.reminder;
    list.appendChild(reminder);
    var appendix = document.createElement("p");
    appendix.textContent = ESGReport.APPENDIX_NOTE;
    list.appendChild(appendix);
    if (!missing.items.length) {
      var done = document.createElement("p");
      done.textContent = "本次已勾選的主題，沒有尚未填寫的必填欄位。";
      list.appendChild(done);
    } else {
      var ol = document.createElement("ol");
      missing.items.forEach(function (item, index) {
        var li = document.createElement("li");
        if (item.jump) {
          var button = document.createElement("button");
          button.type = "button";
          button.className = "jump-link";
          button.dataset.jumpIndex = String(index);
          button.textContent = item.text;
          li.appendChild(button);
        } else {
          li.textContent = item.text;
        }
        ol.appendChild(li);
      });
      list.appendChild(ol);
    }
    var evidence = state.scan && Array.isArray(state.scan.evidence) ? state.scan.evidence : [];
    if (evidence.length) {
      var lead = document.createElement("p");
      lead.textContent = "建議佐證（依章節對照表。這不是報告書欄位，掃描時只看檔名和標題，沒有看到就列在下面）：";
      list.appendChild(lead);
      evidence.forEach(function (item) {
        var line = document.createElement("p");
        line.textContent = item.code + " " + item.title + "：" + item.text + (item.seen ? "　出處：" + item.where : "　這次還沒在檔名或標題看到");
        list.appendChild(line);
      });
    }
  }

  function refreshPreview() {
    var draft = ESGReport.buildDraft(ESG_CHAPTERS, state);
    var missing = ESGReport.buildMissing(ESG_CHAPTERS, state);
    var preview = document.getElementById("draftPreview");
    var count = document.getElementById("missingCount");
    if (preview) preview.innerHTML = draft.fragment;
    renderMissingPreview(missing);
    if (count) count.textContent = String(missing.items.length);
    refreshProgress();
  }

  function refreshYearHeaders() {
    document.querySelectorAll("[data-year-offset]").forEach(function (cell) {
      cell.textContent = ESGReport.yearHeading(state.reportYear, Number(cell.dataset.yearOffset));
    });
  }

  function refreshVisibility() {
    document.querySelectorAll("[data-visible-field]").forEach(function (el) {
      el.hidden = state.values[el.dataset.visibleField] !== el.dataset.visibleEquals;
    });
  }

  function fieldControl(field, opt) {
    opt = opt || {};
    var current = opt.repId ? (opt.row[opt.repKey] || "") : (state.values[field.id] == null ? "" : state.values[field.id]);
    if (field.type === "textarea") {
      var area = document.createElement("textarea");
      area.rows = field.rows || 4;
      area.value = current == null ? "" : String(current);
      tag(area, field, opt);
      return area;
    }
    if (field.type === "select") {
      var select = document.createElement("select");
      var empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "請選擇";
      select.appendChild(empty);
      (field.options || []).forEach(function (name) {
        var option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
      });
      select.value = current == null ? "" : String(current);
      tag(select, field, opt);
      return select;
    }
    if (field.type === "checks") {
      var box = document.createElement("div");
      box.className = "checks";
      var picked = Array.isArray(state.values[field.id]) ? state.values[field.id] : [];
      (field.options || []).forEach(function (name) {
        var label = document.createElement("label");
        var input = document.createElement("input");
        input.type = "checkbox";
        input.value = name;
        input.dataset.checkField = field.id;
        if (!box.querySelector("input")) input.id = "f-" + field.id;
        input.checked = picked.indexOf(name) !== -1;
        label.appendChild(input);
        label.appendChild(document.createTextNode(name));
        box.appendChild(label);
      });
      return box;
    }
    if (field.type === "table") return renderTable(field);
    if (field.type === "repeater") return renderRepeater(field);
    var input = document.createElement("input");
    input.type = "text";
    input.value = current == null ? "" : String(current);
    if (field.type === "number") {
      input.inputMode = "decimal";
      input.className = "num";
      input.autocomplete = "off";
    }
    if (field.hint && field.hint.length <= 42) input.placeholder = field.hint;
    tag(input, field, opt);
    return input;
  }

  function tag(el, field, opt) {
    if (opt.inputId) el.id = opt.inputId;
    if (opt.repId) {
      el.dataset.repId = opt.repId;
      el.dataset.repIndex = String(opt.repIndex);
      el.dataset.repKey = opt.repKey;
      el.id = "r-" + opt.repId + "-" + opt.repIndex + "-" + opt.repKey;
      return;
    }
    el.dataset.field = field.id;
  }

  function fieldBlock(field, opt) {
    opt = opt || {};
    var wrap = document.createElement("div");
    wrap.className = "field";
    if (field.visibleWhen) {
      wrap.dataset.visibleField = field.visibleWhen.field;
      wrap.dataset.visibleEquals = field.visibleWhen.equals;
    }
    if (field.type !== "table" && field.type !== "repeater") {
      var label = document.createElement("label");
      var text = field.label;
      if (field.unit && text.indexOf(field.unit) === -1) text += "（" + field.unit + "）";
      if (opt.repId) text += field.required ? "（這一列有填時必填）" : "（可留空）";
      else text += field.required ? "（必填）" : "（可留空）";
      label.textContent = text;
      if (!opt.repId) {
        opt.inputId = "f-" + field.id;
        label.htmlFor = opt.inputId;
      }
      var head = document.createElement("div");
      head.className = "field-head";
      head.appendChild(label);
      if (!opt.repId && field.required) {
        var badge = document.createElement("span");
        badge.className = "gap-badge";
        badge.dataset.gapFor = field.id;
        badge.textContent = "待補";
        badge.hidden = true;
        head.appendChild(badge);
      }
      wrap.appendChild(head);
    } else {
      var heading = document.createElement("h4");
      heading.textContent = field.label;
      wrap.appendChild(heading);
    }
    if (field.hint && field.type !== "table") {
      var hint = document.createElement("p");
      hint.className = "hint";
      hint.textContent = "手冊提示：" + field.hint;
      wrap.appendChild(hint);
    }
    wrap.appendChild(fieldControl(field, opt));
    if (!opt.repId && field.required) wrap.dataset.requiredField = field.id;
    if (!opt.repId && field.type !== "table" && field.type !== "repeater") {
      var note = sourceBox("v:" + field.id);
      if (note) wrap.appendChild(note);
    }
    return wrap;
  }

  function renderTable(field) {
    var wrap = document.createElement("div");
    wrap.className = "table-wrap";
    wrap.id = "table-" + field.id;
    var table = document.createElement("table");
    if (field.caption) {
      var caption = document.createElement("caption");
      caption.textContent = field.caption;
      table.appendChild(caption);
    }
    var columns = ESGReport.columnsOf(field, state);
    var head = document.createElement("thead");
    var headRow = document.createElement("tr");
    var corner = document.createElement("th");
    corner.textContent = "項目";
    headRow.appendChild(corner);
    columns.forEach(function (column) {
      var th = document.createElement("th");
      th.textContent = column.label;
      if (column.offset !== undefined) th.dataset.yearOffset = String(column.offset);
      headRow.appendChild(th);
    });
    head.appendChild(headRow);
    table.appendChild(head);
    var body = document.createElement("tbody");

    function addDataRow(row) {
      var tr = document.createElement("tr");
      var th = document.createElement("th");
      th.scope = "row";
      th.textContent = ESGReport.rowLabel(row);
      tr.appendChild(th);
      columns.forEach(function (column) {
        tr.appendChild(cellInput(field.id, row.id, column, ESGReport.rowLabel(row), !!row.required));
      });
      body.appendChild(tr);
    }

    (field.rows || []).forEach(addDataRow);
    (state.extras[field.id] || []).forEach(function (extra, index) {
      var tr = document.createElement("tr");
      var th = document.createElement("th");
      var name = document.createElement("input");
      name.type = "text";
      name.placeholder = "自訂項目名稱";
      name.value = extra.name || "";
      name.dataset.extraTable = field.id;
      name.dataset.extraIndex = String(index);
      name.dataset.extraPart = "name";
      name.id = "x-" + field.id + "-" + index + "-name";
      name.setAttribute("aria-label", "自訂項目名稱");
      th.appendChild(name);
      var del = document.createElement("button");
      del.type = "button";
      del.className = "danger tiny";
      del.dataset.removeExtra = field.id;
      del.dataset.removeIndex = String(index);
      del.textContent = "刪除";
      th.appendChild(del);
      tr.appendChild(th);
      columns.forEach(function (column) {
        var td = document.createElement("td");
        var input = document.createElement("input");
        input.type = "text";
        input.inputMode = "decimal";
        input.className = "num";
        input.value = extra.cells && extra.cells[column.id] ? extra.cells[column.id] : "";
        input.dataset.extraTable = field.id;
        input.dataset.extraIndex = String(index);
        input.dataset.extraPart = "cell";
        input.dataset.extraCol = column.id;
        input.id = "x-" + field.id + "-" + index + "-" + column.id;
        input.setAttribute("aria-label", (extra.name || "自訂項目") + " " + column.label);
        td.appendChild(input);
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    (field.footerRows || []).forEach(addDataRow);
    table.appendChild(body);
    wrap.appendChild(table);
    if (field.allowExtraRows) {
      var add = document.createElement("button");
      add.type = "button";
      add.className = "secondary";
      add.dataset.addExtra = field.id;
      add.textContent = field.extraLabel || "新增一列";
      wrap.appendChild(add);
    }
    if (field.tableNote) {
      var note = document.createElement("p");
      note.className = "hint";
      note.textContent = field.tableNote;
      wrap.appendChild(note);
    }
    return wrap;
  }

  function cellInput(tableId, rowId, column, rowName, required) {
    var td = document.createElement("td");
    td.className = "num-cell";
    var input = document.createElement("input");
    input.type = "text";
    input.inputMode = "decimal";
    input.className = "num";
    if (required) input.dataset.requiredCell = "1";
    input.autocomplete = "off";
    input.dataset.cellTable = tableId;
    input.dataset.cellRow = rowId;
    input.dataset.cellCol = column.id;
    input.id = "c-" + tableId + "-" + rowId + "-" + column.id;
    input.value = cellValue(tableId, rowId, column.id);
    input.setAttribute("aria-label", rowName + " " + column.label);
    td.appendChild(input);
    var note = sourceBox("c:" + tableId + ":" + rowId + ":" + column.id);
    if (note) td.appendChild(note);
    return td;
  }

  function renderRepeater(field) {
    var wrap = document.createElement("div");
    wrap.className = "repeater";
    var rows = state.repeaters[field.id] || [];
    if (!rows.length) {
      var empty = document.createElement("p");
      empty.className = "hint";
      empty.textContent = "尚未新增。不新增就不會出現在草稿，也不算缺漏。";
      wrap.appendChild(empty);
    }
    rows.forEach(function (row, index) {
      var box = document.createElement("div");
      box.className = "rep-row";
      var title = document.createElement("h4");
      title.textContent = (field.itemTitle || "項目") + " " + (index + 1);
      box.appendChild(title);
      var del = document.createElement("button");
      del.type = "button";
      del.className = "danger tiny";
      del.dataset.removeRep = field.id;
      del.dataset.removeIndex = String(index);
      del.textContent = "刪除這列";
      box.appendChild(del);
      (field.fields || []).forEach(function (sub) {
        box.appendChild(fieldBlock(sub, {
          repId: field.id,
          repIndex: index,
          repKey: sub.id,
          row: row
        }));
      });
      wrap.appendChild(box);
    });
    var add = document.createElement("button");
    add.type = "button";
    add.className = "secondary";
    add.dataset.addRep = field.id;
    add.textContent = field.addLabel || "新增一列";
    wrap.appendChild(add);
    return wrap;
  }

  function renderBasic() {
    var card = document.createElement("section");
    card.className = "card";
    var title = document.createElement("h2");
    title.textContent = "1. 基本資料";
    card.appendChild(title);
    card.appendChild(basicField("公司名稱", "company", "companyName", "請輸入公司名稱", true));
    card.appendChild(basicField("報告年度", "year", "reportYear", "例如 2025", true));
    var hint = document.createElement("p");
    hint.className = "hint";
    hint.textContent = "請填西元年，例如 2025。表格會把欄名寫成當年、前一年、前兩年，只改欄名，不會填入數字，也不會把民國年換算成西元年。";
    card.appendChild(hint);
    return card;
  }

  function basicField(labelText, bind, id, placeholder, required) {
    var wrap = document.createElement("div");
    wrap.className = "field";
    var label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText + (required ? "（必填）" : "");
    var input = document.createElement("input");
    input.type = "text";
    input.id = id;
    input.placeholder = placeholder;
    input.dataset.bind = bind;
    input.autocomplete = "off";
    input.value = bind === "company" ? state.companyName : state.reportYear;
    wrap.appendChild(label);
    wrap.appendChild(input);
    if (required) {
      wrap.dataset.requiredField = id;
      var badge = document.createElement("span");
      badge.className = "gap-badge";
      badge.dataset.gapFor = id;
      badge.textContent = "待補";
      wrap.appendChild(badge);
    }
    var note = sourceBox(bind === "company" ? "company" : "year");
    if (note) wrap.appendChild(note);
    return wrap;
  }

  function renderTopics() {
    var card = document.createElement("section");
    card.className = "card";
    var title = document.createElement("h2");
    title.textContent = "3. 這次要寫的重大主題";
    card.appendChild(title);
    var note = document.createElement("p");
    note.className = "hint";
    note.textContent = "勾選的主題才會出現在下面、草稿和缺漏清單。取消勾選只是先略過，已經填的內容仍會留著。";
    card.appendChild(note);
    var actions = document.createElement("div");
    actions.className = "row-actions";
    var all = document.createElement("button");
    all.type = "button";
    all.className = "secondary";
    all.dataset.setAll = "1";
    all.textContent = "全部勾選";
    var none = document.createElement("button");
    none.type = "button";
    none.className = "secondary";
    none.dataset.setAll = "0";
    none.textContent = "全部取消";
    actions.appendChild(all);
    actions.appendChild(none);
    card.appendChild(actions);
    ESG_CHAPTERS.forEach(function (chapter) {
      var group = document.createElement("div");
      group.className = "topic-group";
      var heading = document.createElement("h3");
      heading.textContent = "第 " + chapter.number + " 章　" + chapter.title;
      group.appendChild(heading);
      var list = document.createElement("div");
      list.className = "topics";
      (chapter.sections || []).forEach(function (section) {
        var label = document.createElement("label");
        var box = document.createElement("input");
        box.type = "checkbox";
        box.id = "topic-" + section.id;
        box.dataset.topic = section.id;
        box.checked = !!state.topics[section.id];
        label.appendChild(box);
        label.appendChild(document.createTextNode(section.code + " " + section.title));
        list.appendChild(label);
      });
      group.appendChild(list);
      card.appendChild(group);
    });
    return card;
  }

  function currentChapter() {
    var current = null;
    ESG_CHAPTERS.forEach(function (chapter) {
      if (chapter.number === activeChapter) current = chapter;
    });
    return current || ESG_CHAPTERS[0];
  }

  function renderChapterNav() {
    var nav = document.getElementById("chapterNav");
    if (!nav) return;
    nav.textContent = "";
    var progress = ESGReport.buildProgress ? ESGReport.buildProgress(ESG_CHAPTERS, state) : { chapters: {}, sections: {} };
    ESG_CHAPTERS.forEach(function (chapter) {
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.chapter = chapter.number;
      var active = chapter.number === activeChapter;
      button.className = active ? "active" : "secondary";
      if (active) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
      var name = document.createElement("span");
      name.className = "ch-name";
      var number = document.createElement("span");
      number.className = "ch-no";
      number.textContent = chapter.number;
      name.appendChild(number);
      name.appendChild(document.createTextNode("　" + chapter.title));
      var count = document.createElement("span");
      count.className = "ch-progress";
      count.textContent = progressLabel(progress.chapters[chapter.number]);
      button.appendChild(name);
      button.appendChild(count);
      nav.appendChild(button);
    });
    renderSectionNav(progress);
    updateBreadcrumb();
  }

  function renderSectionNav(progress) {
    var box = document.getElementById("sectionNav");
    if (!box) return;
    box.textContent = "";
    var chapter = currentChapter();
    if (!chapter) return;
    (chapter.sections || []).forEach(function (section) {
      if (!state.topics[section.id]) return;
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.sectionJump = section.id;
      button.className = section.id === activeSection ? "active" : "";
      var name = document.createElement("span");
      name.className = "sec-name";
      name.textContent = section.code + "　" + section.title;
      var count = document.createElement("span");
      count.className = "sec-progress";
      count.textContent = progressLabel(progress.sections[section.id]);
      button.appendChild(name);
      button.appendChild(count);
      box.appendChild(button);
    });
  }

  function updateBreadcrumb() {
    var el = document.getElementById("breadcrumb");
    var chapter = currentChapter();
    if (!el || !chapter) return;
    var text = "第 " + chapter.number + " 章　" + chapter.title;
    if (activeSection) {
      (chapter.sections || []).forEach(function (section) {
        if (section.id === activeSection) text += " ／ " + section.code + "　" + section.title;
      });
    }
    el.textContent = text;
  }

  function renderSection(section) {
    var details = document.createElement("details");
    details.className = "topic";
    details.id = "sec-" + section.id;
    details.dataset.section = section.id;
    details.open = !!openTopics[section.id];
    details.hidden = !state.topics[section.id];
    var summary = document.createElement("summary");
    var progress = ESGReport.buildProgress ? ESGReport.buildProgress(ESG_CHAPTERS, state) : { sections: {} };
    summary.textContent = section.code + "　" + section.title + "（" + progressLabel(progress.sections[section.id]) + "）";
    details.appendChild(summary);
    if (section.intro) {
      var intro = document.createElement("p");
      intro.className = "intro";
      intro.textContent = section.intro;
      details.appendChild(intro);
    }
    var samePart = (section.parts || []).some(function (part) { return part.code === section.code; });
    if (samePart) {
      var sectionOutline = renderOutline(outlineEntry(section.code));
      if (sectionOutline) details.appendChild(sectionOutline);
    }
    (section.parts || []).forEach(function (part) {
      if (part.showHeading) {
        var heading = document.createElement("h3");
        heading.className = "part-title";
        heading.textContent = part.code + "　" + part.title;
        details.appendChild(heading);
      }
      if (part.code !== section.code) {
        var partOutline = renderOutline(outlineEntry(part.code));
        if (partOutline) details.appendChild(partOutline);
      }
      ESGReport.GROUP_ORDER.forEach(function (groupId) {
        var clusters = (part.clusters || []).filter(function (cluster) {
          return cluster.group === groupId;
        });
        if (!clusters.length) return;
        var group = document.createElement("div");
        group.className = "group group-" + groupId;
        var title = document.createElement("h3");
        title.textContent = ESGReport.GROUP_TITLE[groupId];
        group.appendChild(title);
        if (groupId === "data") {
          var warn = document.createElement("p");
          warn.className = "ui-note";
          warn.textContent = "空白在草稿和匯出檔會顯示「待補」。掃描只會帶入檔案裡寫明的數字，不會估算、換算或加總。";
          group.appendChild(warn);
        }
        clusters.forEach(function (cluster) {
          var box = document.createElement("fieldset");
          var legend = document.createElement("legend");
          legend.textContent = "手冊項目：" + cluster.handbookItem;
          box.appendChild(legend);
          if (cluster.uiNote) {
            var note = document.createElement("p");
            note.className = "ui-note";
            note.textContent = cluster.uiNote;
            box.appendChild(note);
          }
          (cluster.fields || []).forEach(function (field) {
            box.appendChild(fieldBlock(field));
          });
          group.appendChild(box);
        });
        details.appendChild(group);
      });
    });
    return details;
  }

  function outlineEntry(code) {
    var entries = window.ESG_OUTLINE && ESG_OUTLINE.entries ? ESG_OUTLINE.entries : [];
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].code === code) return entries[i];
    }
    return null;
  }

  function renderOutline(entry) {
    if (!entry) return null;
    var has = entry.gri || entry.esg || entry.griFocus || entry.esgFocus || (entry.evidence && entry.evidence.length) || entry.crossRef || entry.tip;
    if (!has) return null;
    var box = document.createElement("details");
    box.className = "outline";
    var summary = document.createElement("summary");
    summary.textContent = "GRI／ESG 評鑑對照　" + entry.code + "　" + entry.title;
    box.appendChild(summary);
    var body = document.createElement("div");
    body.className = "outline-body";
    var title = document.createElement("p");
    title.className = "outline-title";
    title.textContent = "章節對照第 " + entry.row + " 列　" + entry.code + "　" + entry.title + "（這是對照，不是公司已填的內容）";
    body.appendChild(title);
    function line(label, text) {
      if (!text) return;
      var p = document.createElement("p");
      p.textContent = label + text;
      body.appendChild(p);
    }
    line("GRI 揭露編號：", entry.gri);
    line("116 年 ESG 評鑑代號：", entry.esg);
    if (entry.esg && window.ESG_OUTLINE) {
      var codes = entry.esg.split("、");
      (ESG_OUTLINE.evaluations || []).forEach(function (item) {
        if (codes.indexOf(item.code) === -1) return;
        var p = document.createElement("p");
        p.className = "hint";
        p.textContent = item.code + " 評鑑主題：" + item.topic + "。主要採認位置：" + item.where + "。評鑑明細第 " + item.row + " 列。";
        body.appendChild(p);
      });
    }
    line("GRI 揭露重點：", entry.griFocus);
    line("評鑑重點：", entry.esgFocus);
    if (entry.tip) {
      var tip = document.createElement("p");
      tip.className = "hint";
      tip.textContent = entry.tip + "（只做畫面提示，不會寫進草稿）";
      body.appendChild(tip);
    }
    if (entry.evidence && entry.evidence.length) {
      var lead = document.createElement("p");
      lead.textContent = "建議向客戶索取的佐證。掃描時用檔名和標題核對，不會把這段文字寫進報告書：";
      body.appendChild(lead);
      var list = document.createElement("ul");
      entry.evidence.forEach(function (item) {
        var seen = null;
        if (state.scan && state.scan.evidence) {
          state.scan.evidence.forEach(function (row) {
            if (row.code === entry.code && row.text === item.text) seen = row;
          });
        }
        var li = document.createElement("li");
        li.textContent = item.text + (seen ? (seen.seen ? "　已看到：" + seen.where : "　這次還沒在檔名或標題看到") : "");
        list.appendChild(li);
      });
      body.appendChild(list);
    }
    if (entry.crossRef) {
      var note = document.createElement("p");
      note.className = "cross-ref";
      note.textContent = entry.crossRef.code + "　" + entry.crossRef.title + "（對照表第 " + entry.crossRef.row + " 列）對應 " + entry.crossRef.esg + "，評鑑重點：" + entry.crossRef.esgFocus + "。" + entry.crossRef.note;
      body.appendChild(note);
    }
    box.appendChild(body);
    return box;
  }

  function renderScan() {
    var card = document.createElement("section");
    card.className = "card";
    var title = document.createElement("h2");
    title.textContent = "2. 掃描公司提供的資料";
    card.appendChild(title);
    var note = document.createElement("p");
    note.className = "hint";
    note.textContent = "選擇公司自己的 Word（.docx）、Excel（.xlsx）或 PDF。檔案只在這台電腦讀取，不會上傳。只有出處對得上的內容會填進空白欄，並標上出處。不確定的保持空白（待補）。章節對照表不會被當成公司資料。";
    card.appendChild(note);
    var row = document.createElement("div");
    row.className = "row-actions";
    var label = document.createElement("label");
    label.className = "file-btn";
    label.id = "scanFileBtn";
    label.tabIndex = 0;
    label.textContent = "選擇檔案";
    var input = document.createElement("input");
    input.type = "file";
    input.id = "scanFiles";
    input.multiple = true;
    input.accept = ".docx,.xlsx,.pdf,application/pdf";
    label.appendChild(input);
    var button = document.createElement("button");
    button.type = "button";
    button.dataset.scan = "1";
    button.textContent = "開始掃描";
    row.appendChild(label);
    row.appendChild(button);
    card.appendChild(row);
    var picked = document.createElement("p");
    picked.id = "scanPicked";
    picked.className = "hint";
    picked.textContent = scanPickedText();
    card.appendChild(picked);
    if (state.scan && state.scan.summary) {
      var summary = document.createElement("p");
      summary.className = "scan-summary";
      summary.textContent = state.scan.summary;
      card.appendChild(summary);
      function dump(heading, items, clickable) {
        if (!items || !items.length) return;
        var h = document.createElement("p");
        h.textContent = heading;
        card.appendChild(h);
        var list = document.createElement("ul");
        items.forEach(function (item, index) {
          var li = document.createElement("li");
          var jump = clickable ? scanItemJump(item) : null;
          if (jump) {
            var button = document.createElement("button");
            button.type = "button";
            button.className = "scan-jump";
            button.dataset.scanJump = String(index);
            button.textContent = scanItemText(item);
            li.appendChild(button);
          } else {
            li.textContent = scanItemText(item);
          }
          list.appendChild(li);
        });
        card.appendChild(list);
      }
      dump("這次帶入：", state.scan.filled, true);
      dump("沒有帶入：", state.scan.conflicts, false);
      dump("讀檔說明：", state.scan.notes, false);
    }
    return card;
  }

  function scanPickedText() {
    if (state.scan && state.scan.summary) {
      var names = (state.scan.files || []).map(function (file) { return file.file; }).filter(Boolean);
      if (names.length) return "掃描完成：" + names.join("、");
      return "掃描完成。";
    }
    if (lastScanNames.length) return "已選：" + lastScanNames.join("、");
    return "還沒選擇檔案。";
  }

  function render() {
    var root = document.getElementById("app");
    if (!root) return;
    root.textContent = "";
    if (!window.ESG_CHAPTERS || !window.ESGReport) {
      root.textContent = "程式沒有載入完整。請確認 index.html、css 與 js 資料夾放在一起後再重新開啟。";
      return;
    }
    var settings = document.createElement("details");
    settings.className = "report-settings";
    settings.id = "reportSettings";
    settings.open = settingsOpen;
    var settingsSummary = document.createElement("summary");
    settingsSummary.textContent = "報告書設定";
    settings.appendChild(settingsSummary);
    settings.appendChild(renderBasic());
    var scanCard = renderScan();
    scanCard.id = "scanArea";
    settings.appendChild(scanCard);
    settings.appendChild(renderTopics());
    root.appendChild(settings);
    renderChapterNav();
    var current = currentChapter();
    if (current) {
      var chapterHead = document.createElement("div");
      chapterHead.className = "chapter-head";
      var chapNo = document.createElement("span");
      chapNo.className = "chap-no";
      chapNo.textContent = current.number;
      var chapterTitle = document.createElement("h2");
      chapterTitle.id = "chapterTitle";
      chapterTitle.textContent = current.title;
      chapterHead.appendChild(chapNo);
      chapterHead.appendChild(chapterTitle);
      root.appendChild(chapterHead);
      var topicActions = document.createElement("div");
      topicActions.className = "row-actions";
      var expand = document.createElement("button");
      expand.type = "button";
      expand.className = "secondary";
      expand.dataset.expandTopics = "1";
      expand.textContent = "全部展開";
      var collapse = document.createElement("button");
      collapse.type = "button";
      collapse.className = "secondary";
      collapse.dataset.expandTopics = "0";
      collapse.textContent = "全部收合";
      topicActions.appendChild(expand);
      topicActions.appendChild(collapse);
      root.appendChild(topicActions);
      var chapterOutline = renderOutline(outlineEntry(current.number));
      if (chapterOutline) root.appendChild(chapterOutline);
      (current.sections || []).forEach(function (section) {
        root.appendChild(renderSection(section));
      });
    }
    refreshVisibility();
    refreshYearHeaders();
    refreshBlankMarks();
    setMode(viewMode);
    queuePreview();
  }

  function handleEdit(event) {
    var target = event.target;
    if (!target || !target.dataset) return;
    var changed = false;
    if (target.dataset.bind === "company") {
      state.companyName = target.value;
      changed = true;
    } else if (target.dataset.bind === "year") {
      state.reportYear = target.value;
      changed = true;
      refreshYearHeaders();
    } else if (target.dataset.topic) {
      state.topics[target.dataset.topic] = !!target.checked;
      var section = document.getElementById("sec-" + target.dataset.topic);
      if (section) section.hidden = !target.checked;
      changed = true;
    } else if (target.dataset.field) {
      state.values[target.dataset.field] = target.value;
      changed = true;
    } else if (target.dataset.checkField) {
      var picked = [];
      document.querySelectorAll('input[data-check-field="' + target.dataset.checkField + '"]').forEach(function (box) {
        if (box.checked) picked.push(box.value);
      });
      state.values[target.dataset.checkField] = picked;
      changed = true;
    } else if (target.dataset.cellTable) {
      var tableId = target.dataset.cellTable;
      var rowId = target.dataset.cellRow;
      var colId = target.dataset.cellCol;
      if (!state.tables[tableId]) state.tables[tableId] = {};
      if (!state.tables[tableId][rowId]) state.tables[tableId][rowId] = {};
      state.tables[tableId][rowId][colId] = target.value;
      changed = true;
    } else if (target.dataset.extraTable) {
      var extraTable = target.dataset.extraTable;
      var extraIndex = Number(target.dataset.extraIndex);
      var row = state.extras[extraTable] && state.extras[extraTable][extraIndex];
      if (!row) return;
      if (target.dataset.extraPart === "name") row.name = target.value;
      else {
        if (!row.cells) row.cells = {};
        row.cells[target.dataset.extraCol] = target.value;
      }
      changed = true;
    } else if (target.dataset.repId) {
      var list = state.repeaters[target.dataset.repId];
      var repRow = list && list[Number(target.dataset.repIndex)];
      if (!repRow) return;
      repRow[target.dataset.repKey] = target.value;
      changed = true;
    }
    if (!changed) return;
    var key = sourceKeyFrom(target);
    if (key) {
      var current = target.dataset.checkField ? state.values[target.dataset.checkField] : target.value;
      ESGReport.touchSource(state, key, current);
      refreshSourceNote(key);
    }
    save();
    refreshVisibility();
    refreshBlankMarks();
    queuePreview();
  }

  function rerender(focusSelector) {
    var y = window.scrollY;
    render();
    window.scrollTo(0, y);
    if (focusSelector) {
      var el = document.querySelector(focusSelector);
      if (el) el.focus();
    }
  }

  function jumpSelector(jump) {
    if (!jump) return "";
    if (jump.kind === "company") return "#companyName";
    if (jump.kind === "year") return "#reportYear";
    if (jump.kind === "field") return "#f-" + jump.id;
    if (jump.kind === "table") return "#table-" + jump.id;
    if (jump.kind === "section") return "#sec-" + jump.section;
    if (jump.kind === "cell") return "#c-" + jump.table + "-" + jump.row + "-" + jump.col;
    if (jump.kind === "extra") {
      if (jump.part === "name") return "#x-" + jump.table + "-" + jump.index + "-name";
      return "#x-" + jump.table + "-" + jump.index + "-" + jump.col;
    }
    if (jump.kind === "rep") return "#r-" + jump.id + "-" + jump.index + "-" + jump.key;
    return "";
  }

  function focusJump(jump) {
    var selector = jumpSelector(jump);
    var el = selector ? document.querySelector(selector) : null;
    if (!el && jump && jump.section) el = document.getElementById("sec-" + jump.section);
    if (!el) return;
    el.scrollIntoView({ block: "center" });
    if (typeof el.focus === "function") el.focus();
  }

  function jumpTo(jump) {
    if (!jump) return;
    setMode("fill");
    if (jump.kind === "company" || jump.kind === "year") settingsOpen = true;
    if (jump.chapter) activeChapter = String(jump.chapter);
    if (jump.section) {
      openTopics[jump.section] = true;
      activeSection = jump.section;
    }
    pendingJump = jump;
    render();
    if (jump.kind === "company" || jump.kind === "year") {
      var settings = document.getElementById("reportSettings");
      if (settings) settings.open = true;
    }
    focusJump(jump);
    pendingJump = null;
    closeDrawer();
  }

  function jumpNextBlank() {
    var missing = ESGReport.buildMissing(ESG_CHAPTERS, state);
    if (!missing.items.length) {
      setStatus("目前沒有空白的必填欄。");
      return;
    }
    if (nextBlankIndex >= missing.items.length) nextBlankIndex = 0;
    var item = missing.items[nextBlankIndex];
    nextBlankIndex += 1;
    if (item && item.jump) jumpTo(item.jump);
    else setStatus("這一項沒有對應的欄位。");
  }

  function fieldCatalog() {
    var rows = [];
    rows.push({ label: "公司名稱", code: "基本資料", chapter: "", section: "", jump: { kind: "company" } });
    rows.push({ label: "報告年度", code: "基本資料", chapter: "", section: "", jump: { kind: "year" } });
    ESG_CHAPTERS.forEach(function (chapter) {
      (chapter.sections || []).forEach(function (section) {
        (section.parts || []).forEach(function (part) {
          (part.clusters || []).forEach(function (cluster) {
            (cluster.fields || []).forEach(function (field) {
              rows.push({
                label: field.label,
                code: section.code,
                part: part.code,
                chapter: chapter.number,
                section: section.id,
                title: section.title,
                jump: { kind: field.type === "table" ? "table" : (field.type === "repeater" ? "section" : "field"), id: field.id, chapter: chapter.number, section: section.id }
              });
              if (field.type === "table") {
                (field.rows || []).concat(field.footerRows || []).forEach(function (row) {
                  ESGReport.columnsOf(field, state).forEach(function (column) {
                    rows.push({
                      label: field.label + "／" + ESGReport.rowLabel(row) + "／" + column.label,
                      code: section.code,
                      part: part.code,
                      chapter: chapter.number,
                      section: section.id,
                      title: section.title,
                      jump: { kind: "cell", table: field.id, row: row.id, col: column.id, chapter: chapter.number, section: section.id }
                    });
                  });
                });
              }
              if (field.type === "repeater") {
                (field.fields || []).forEach(function (sub) {
                  rows.push({
                    label: field.label + "／" + sub.label,
                    code: section.code,
                    part: part.code,
                    chapter: chapter.number,
                    section: section.id,
                    title: section.title,
                    jump: { kind: "rep", id: field.id, index: 0, key: sub.id, chapter: chapter.number, section: section.id }
                  });
                });
              }
            });
          });
        });
      });
    });
    return rows;
  }

  function renderSearchResults(query) {
    var box = document.getElementById("searchResults");
    if (!box) return;
    var text = String(query || "").trim().toLowerCase();
    box.textContent = "";
    if (!text) {
      box.hidden = true;
      return;
    }
    var hits = fieldCatalog().filter(function (item) {
      var hay = [item.label, item.code, item.part, item.title, "第" + item.chapter + "章"].join(" ").toLowerCase();
      return hay.indexOf(text) !== -1;
    }).slice(0, 40);
    box.hidden = false;
    if (!hits.length) {
      var empty = document.createElement("p");
      empty.className = "hint";
      empty.textContent = "沒有符合的欄位。";
      box.appendChild(empty);
      return;
    }
    var list = document.createElement("ul");
    hits.forEach(function (item) {
      var li = document.createElement("li");
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.searchJump = "1";
      button._jump = item.jump;
      button.textContent = (item.code ? item.code + "　" : "") + item.label;
      li.appendChild(button);
      list.appendChild(li);
    });
    box.appendChild(list);
  }

  function currentChapterSections() {
    var current = null;
    ESG_CHAPTERS.forEach(function (chapter) {
      if (chapter.number === activeChapter) current = chapter;
    });
    return current ? current.sections || [] : [];
  }

  function handleClick(event) {
    var searchButton = event.target.closest("[data-search-jump]");
    if (searchButton && searchButton._jump) {
      jumpTo(searchButton._jump);
      var results = document.getElementById("searchResults");
      if (results) results.hidden = true;
      return;
    }
    var jumpButton = event.target.closest("[data-jump-index]");
    if (jumpButton) {
      var missing = ESGReport.buildMissing(ESG_CHAPTERS, state);
      var item = missing.items[Number(jumpButton.dataset.jumpIndex)];
      if (item && item.jump) jumpTo(item.jump);
      return;
    }
    var scanButton = event.target.closest("[data-scan-jump]");
    if (scanButton && state.scan && state.scan.filled) {
      var filledItem = state.scan.filled[Number(scanButton.dataset.scanJump)];
      var filledJump = scanItemJump(filledItem);
      if (filledJump) jumpTo(filledJump);
      return;
    }
    var button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.chapter) {
      setMode("fill");
      activeChapter = button.dataset.chapter;
      activeSection = "";
      render();
      var title = document.getElementById("chapterTitle");
      if (title) title.scrollIntoView({ block: "start" });
      closeDrawer();
      return;
    }
    if (button.dataset.sectionJump) {
      jumpTo({ chapter: activeChapter, section: button.dataset.sectionJump, kind: "section" });
      var sectionEl = document.getElementById("sec-" + button.dataset.sectionJump);
      if (sectionEl) sectionEl.scrollIntoView({ block: "start" });
      return;
    }
    if (button.dataset.expandTopics != null) {
      var open = button.dataset.expandTopics === "1";
      currentChapterSections().forEach(function (section) {
        openTopics[section.id] = open;
        var details = document.getElementById("sec-" + section.id);
        if (details) details.open = open;
      });
      return;
    }
    if (button.dataset.setAll != null) {
      var on = button.dataset.setAll === "1";
      Object.keys(state.topics).forEach(function (id) {
        state.topics[id] = on;
        var box = document.getElementById("topic-" + id);
        if (box) box.checked = on;
        var section = document.getElementById("sec-" + id);
        if (section) section.hidden = !on;
      });
      save();
      queuePreview();
      return;
    }
    if (button.dataset.addExtra) {
      var tableId = button.dataset.addExtra;
      if (!state.extras[tableId]) state.extras[tableId] = [];
      state.extras[tableId].push({ name: "", cells: {} });
      var index = state.extras[tableId].length - 1;
      save();
      rerender('input[data-extra-table="' + tableId + '"][data-extra-index="' + index + '"]');
      return;
    }
    if (button.dataset.removeExtra) {
      var rows = state.extras[button.dataset.removeExtra] || [];
      rows.splice(Number(button.dataset.removeIndex), 1);
      save();
      rerender();
      return;
    }
    if (button.dataset.addRep) {
      var repId = button.dataset.addRep;
      if (!state.repeaters[repId]) state.repeaters[repId] = [];
      state.repeaters[repId].push({});
      save();
      rerender();
      return;
    }
    if (button.dataset.clearSource) {
      ESGReport.clearSource(state, button.dataset.clearSource);
      save();
      rerender();
      setStatus("已清除出處。欄位裡的文字還在，之後視同你自己填的。");
      return;
    }
    if (button.dataset.scan) {
      var scanInput = document.getElementById("scanFiles");
      var chosen = scanInput && scanInput.files ? Array.prototype.slice.call(scanInput.files) : [];
      if (!chosen.length) {
        setStatus("請先選擇 .docx、.xlsx 或 .pdf。");
        return;
      }
      setStatus("正在這台電腦讀取檔案，不會上傳。");
      Promise.all(chosen.map(function (file) {
        return file.arrayBuffer().then(function (buffer) {
          var bytes = new Uint8Array(buffer);
          if (/\.pdf$/i.test(file.name)) return ESGPdf.readPdf(file.name, bytes);
          return ESGOffice.readOffice(file.name, bytes);
        });
      })).then(function (parsed) {
        var result = ESGScan.apply(ESG_CHAPTERS, window.ESG_OUTLINE, state, parsed);
        state = result.state;
        save();
        rerender();
        setStatus(result.summary);
      }).catch(function (error) {
        setStatus(error && error.message ? error.message : "掃描沒有完成。");
      });
      return;
    }
    if (button.dataset.removeRep) {
      var repRows = state.repeaters[button.dataset.removeRep] || [];
      repRows.splice(Number(button.dataset.removeIndex), 1);
      save();
      rerender();
    }
  }

  function exportDraft(kind) {
    var draft = ESGReport.buildDraft(ESG_CHAPTERS, state);
    var base = ESGReport.fileBase(state, ESG_CHAPTERS);
    if (kind === "html") {
      download(base + "草稿.html", draft.html, "text/html;charset=utf-8");
    } else {
      download(base + "草稿.txt", ESGReport.withBom(draft.text), "text/plain;charset=utf-8");
    }
    setStatus("已匯出永續報告書草稿。");
  }

  function exportMissing() {
    var missing = ESGReport.buildMissing(ESG_CHAPTERS, state);
    var base = ESGReport.fileBase(state, ESG_CHAPTERS);
    download(base + "缺漏清單.txt", ESGReport.withBom(missing.text), "text/plain;charset=utf-8");
    setStatus("已匯出缺漏清單。");
  }

  function exportBackup() {
    var base = ESGReport.fileBase(state, ESG_CHAPTERS);
    download(base + "備份.json", ESGReport.serializeBackup(state), "application/json;charset=utf-8");
    setStatus("已匯出備份。");
  }

  function importBackup(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var raw = ESGReport.parseBackup(String(reader.result || ""));
        if (!window.confirm("匯入會用備份檔覆蓋目前畫面上的內容。要繼續嗎？")) return;
        state = ESGReport.normalizeState(raw, ESG_CHAPTERS);
        settingsOpen = basicsNeedOpen(state);
        save();
        render();
        setStatus("已從備份還原。");
      } catch (error) {
        setStatus(error.message || "無法讀取這個備份。");
      }
    };
    reader.readAsText(file, "UTF-8");
  }

  function bind() {
    var app = document.getElementById("app");
    app.addEventListener("input", handleEdit);
    app.addEventListener("change", function (event) {
      var target = event.target;
      if (target && target.id === "scanFiles") {
        var picked = document.getElementById("scanPicked");
        var names = target.files ? Array.prototype.map.call(target.files, function (file) { return file.name; }) : [];
        lastScanNames = names;
        if (picked) picked.textContent = names.length ? "已選：" + names.join("、") : "還沒選擇檔案。";
        return;
      }
      handleEdit(event);
    });
    app.addEventListener("click", handleClick);
    app.addEventListener("toggle", function (event) {
      var details = event.target;
      if (!details || !details.classList) return;
      if (details.id === "reportSettings") settingsOpen = !!details.open;
      if (!details.classList.contains("topic")) return;
      if (details.dataset.section) {
        openTopics[details.dataset.section] = !!details.open;
        if (details.open) {
          activeSection = details.dataset.section;
          updateBreadcrumb();
        }
      }
    }, true);
    var chapterNav = document.getElementById("chapterNav");
    if (chapterNav) chapterNav.addEventListener("click", handleClick);
    var sectionNav = document.getElementById("sectionNav");
    if (sectionNav) sectionNav.addEventListener("click", handleClick);
    var sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.addEventListener("click", handleClick);
    var missingBox = document.getElementById("missingPreview");
    if (missingBox) missingBox.addEventListener("click", handleClick);
    var searchResults = document.getElementById("searchResults");
    if (searchResults) searchResults.addEventListener("click", handleClick);
    var jumpNext = document.getElementById("jumpNextBlank");
    if (jumpNext) jumpNext.addEventListener("click", jumpNextBlank);
    var search = document.getElementById("fieldSearch");
    if (search) {
      search.addEventListener("input", function () { renderSearchResults(search.value); });
    }
    var modeFill = document.getElementById("modeFill");
    var modePreview = document.getElementById("modePreview");
    if (modeFill) modeFill.addEventListener("click", function () { setMode("fill"); });
    if (modePreview) modePreview.addEventListener("click", function () { setMode("preview"); });
    var scanJumpBtn = document.getElementById("scanJumpBtn");
    if (scanJumpBtn) scanJumpBtn.addEventListener("click", openScanPanel);
    var navToggle = document.getElementById("navToggle");
    var navBackdrop = document.getElementById("navBackdrop");
    if (navToggle) {
      navToggle.addEventListener("click", function () {
        var open = !document.body.classList.contains("nav-open");
        document.body.classList.toggle("nav-open", open);
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        if (navBackdrop) navBackdrop.hidden = !open;
      });
    }
    if (navBackdrop) navBackdrop.addEventListener("click", closeDrawer);
    document.addEventListener("click", function (event) {
      var more = document.getElementById("moreMenu");
      if (more && more.open && !more.contains(event.target)) more.open = false;
    });
    document.getElementById("exportDraftHtml").addEventListener("click", function () { exportDraft("html"); });
    document.getElementById("exportDraftTxt").addEventListener("click", function () { exportDraft("txt"); });
    document.getElementById("exportMissing").addEventListener("click", exportMissing);
    document.getElementById("exportBackup").addEventListener("click", exportBackup);
    document.getElementById("importFile").addEventListener("change", function (event) {
      var file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) importBackup(file);
    });
    document.getElementById("clearData").addEventListener("click", function () {
      if (!window.confirm("要清除這台瀏覽器裡儲存的填寫內容嗎？清除後無法復原。若需要留底，請先匯出備份。")) return;
      state = ESGReport.emptyState(ESG_CHAPTERS);
      openTopics = {};
      lastScanNames = [];
      nextBlankIndex = 0;
      settingsOpen = true;
      save();
      render();
      setStatus("已清除這台瀏覽器裡的填寫內容。");
    });
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
