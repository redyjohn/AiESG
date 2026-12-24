/* 畫面。只讀 chapters.js 的定義來畫欄位，資料存在 localStorage。
   不連線、不估算。 */
(function () {
  "use strict";

  var STORAGE_KEY = "tw-esg-report-writer-v1";
  var state = loadState();
  var previewQueued = false;
  var activeChapter = "1";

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
      setStatus("已自動存在這台瀏覽器（不會上傳）。");
    } catch (error) {
      setStatus("無法存在瀏覽器，請改按「匯出備份」。");
    }
  }

  function setStatus(text) {
    var el = document.getElementById("status");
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

  function refreshPreview() {
    var draft = ESGReport.buildDraft(ESG_CHAPTERS, state);
    var missing = ESGReport.buildMissing(ESG_CHAPTERS, state);
    var preview = document.getElementById("draftPreview");
    var list = document.getElementById("missingPreview");
    var count = document.getElementById("missingCount");
    if (preview) preview.innerHTML = draft.fragment;
    if (list) list.textContent = missing.text;
    if (count) count.textContent = String(missing.items.length);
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
      wrap.appendChild(label);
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
    if (!opt.repId && field.type !== "table" && field.type !== "repeater") {
      var note = sourceBox("v:" + field.id);
      if (note) wrap.appendChild(note);
    }
    return wrap;
  }

  function renderTable(field) {
    var wrap = document.createElement("div");
    wrap.className = "table-wrap";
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
        tr.appendChild(cellInput(field.id, row.id, column, ESGReport.rowLabel(row)));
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

  function cellInput(tableId, rowId, column, rowName) {
    var td = document.createElement("td");
    var input = document.createElement("input");
    input.type = "text";
    input.inputMode = "decimal";
    input.className = "num";
    input.autocomplete = "off";
    input.dataset.cellTable = tableId;
    input.dataset.cellRow = rowId;
    input.dataset.cellCol = column.id;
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

  function renderChapterNav() {
    var nav = document.createElement("nav");
    nav.className = "chapter-nav";
    nav.setAttribute("aria-label", "章節切換");
    ESG_CHAPTERS.forEach(function (chapter) {
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.chapter = chapter.number;
      button.className = chapter.number === activeChapter ? "active" : "secondary";
      button.textContent = "第 " + chapter.number + " 章　" + chapter.title;
      nav.appendChild(button);
    });
    return nav;
  }

  function renderSection(section) {
    var details = document.createElement("details");
    details.className = "topic";
    details.id = "sec-" + section.id;
    details.open = true;
    details.hidden = !state.topics[section.id];
    var summary = document.createElement("summary");
    summary.textContent = section.code + "　" + section.title;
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
    var box = document.createElement("div");
    box.className = "outline";
    var title = document.createElement("p");
    title.className = "outline-title";
    title.textContent = "章節對照第 " + entry.row + " 列　" + entry.code + "　" + entry.title + "（這是對照，不是公司已填的內容）";
    box.appendChild(title);
    function line(label, text) {
      if (!text) return;
      var p = document.createElement("p");
      p.textContent = label + text;
      box.appendChild(p);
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
        box.appendChild(p);
      });
    }
    line("GRI 揭露重點：", entry.griFocus);
    line("評鑑重點：", entry.esgFocus);
    if (entry.tip) {
      var tip = document.createElement("p");
      tip.className = "hint";
      tip.textContent = entry.tip + "（只做畫面提示，不會寫進草稿）";
      box.appendChild(tip);
    }
    if (entry.evidence && entry.evidence.length) {
      var lead = document.createElement("p");
      lead.textContent = "建議向客戶索取的佐證。掃描時用檔名和標題核對，不會把這段文字寫進報告書：";
      box.appendChild(lead);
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
      box.appendChild(list);
    }
    if (entry.crossRef) {
      var note = document.createElement("p");
      note.className = "cross-ref";
      note.textContent = entry.crossRef.code + "　" + entry.crossRef.title + "（對照表第 " + entry.crossRef.row + " 列）對應 " + entry.crossRef.esg + "，評鑑重點：" + entry.crossRef.esgFocus + "。" + entry.crossRef.note;
      box.appendChild(note);
    }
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
    picked.textContent = "還沒選擇檔案。";
    card.appendChild(picked);
    if (state.scan && state.scan.summary) {
      var summary = document.createElement("p");
      summary.className = "scan-summary";
      summary.textContent = state.scan.summary;
      card.appendChild(summary);
      function dump(heading, items) {
        if (!items || !items.length) return;
        var h = document.createElement("p");
        h.textContent = heading;
        card.appendChild(h);
        var list = document.createElement("ul");
        items.forEach(function (item) {
          var li = document.createElement("li");
          li.textContent = item;
          list.appendChild(li);
        });
        card.appendChild(list);
      }
      dump("這次帶入：", state.scan.filled);
      dump("沒有帶入：", state.scan.conflicts);
      dump("讀檔說明：", state.scan.notes);
    }
    return card;
  }

  function render() {
    var root = document.getElementById("app");
    if (!root) return;
    root.textContent = "";
    if (!window.ESG_CHAPTERS || !window.ESGReport) {
      root.textContent = "程式沒有載入完整。請確認 index.html、css 與 js 資料夾放在一起後再重新開啟。";
      return;
    }
    var lead = document.createElement("h2");
    lead.textContent = "開始填寫";
    root.appendChild(lead);
    root.appendChild(renderBasic());
    root.appendChild(renderScan());
    root.appendChild(renderTopics());
    root.appendChild(renderChapterNav());
    var current = null;
    ESG_CHAPTERS.forEach(function (chapter) {
      if (chapter.number === activeChapter) current = chapter;
    });
    if (!current) current = ESG_CHAPTERS[0];
    if (current) {
      var chapterTitle = document.createElement("h2");
      chapterTitle.textContent = "第 " + current.number + " 章　" + current.title;
      root.appendChild(chapterTitle);
      var chapterOutline = renderOutline(outlineEntry(current.number));
      if (chapterOutline) root.appendChild(chapterOutline);
      (current.sections || []).forEach(function (section) {
        root.appendChild(renderSection(section));
      });
    }
    refreshVisibility();
    refreshYearHeaders();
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

  function handleClick(event) {
    var button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.chapter) {
      activeChapter = button.dataset.chapter;
      rerender();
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
        if (picked) picked.textContent = names.length ? "已選：" + names.join("、") : "還沒選擇檔案。";
        return;
      }
      handleEdit(event);
    });
    app.addEventListener("click", handleClick);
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
