/* 草稿與缺漏清單。
   空白內容輸出「待補」。這裡只排版使用者已經輸入的文字，
   不把儲存格相加、不換算單位、不推算缺漏的數字。
   報告年度若是西元數字，只用來產生表格欄名（當年、前一年、前兩年）。 */
(function (root) {
  "use strict";

  var GROUP_ORDER = ["policy", "practice", "data"];
  var GROUP_TITLE = {
    policy: "政策與目標",
    practice: "作法",
    data: "數據與成果"
  };
  var REMINDER = "年報附表的氣候相關資訊，數字要和永續報告書一致。";
  var APPENDIX_NOTE = "7.02 附錄二、氣候相關資訊對應評鑑 E-11，請與 6.01 一併檢視。";
  var GAP = "待補";
  var APP_ID = "tw-esg-report-writer";

  function isBlank(value) {
    if (value == null) return true;
    if (Array.isArray(value)) {
      return value.filter(function (item) { return !isBlank(item); }).length === 0;
    }
    return String(value).trim() === "";
  }

  function parseYear(value) {
    var text = String(value == null ? "" : value).trim();
    var matched = text.match(/^(\d{3,4})年?$/);
    if (!matched) return null;
    return parseInt(matched[1], 10);
  }

  function yearHeading(reportYear, offset) {
    var off = Number(offset);
    if (isBlank(reportYear)) {
      if (off === 0) return "報告年度";
      if (off < 0) return "報告年度" + off;
      return "報告年度+" + off;
    }
    var year = parseYear(reportYear);
    if (year == null) {
      if (off === 0) return String(reportYear).trim();
      return GAP;
    }
    return (year + off) + "年";
  }

  function yearToken(reportYear, offset) {
    var off = Number(offset);
    if (isBlank(reportYear)) return { text: GAP, gap: true };
    var year = parseYear(reportYear);
    if (year == null) {
      if (off === 0) return { text: String(reportYear).trim(), gap: false };
      return { text: GAP, gap: true };
    }
    return { text: String(year + off), gap: false };
  }

  function emptyState(chapters) {
    var topics = {};
    (chapters || []).forEach(function (chapter) {
      (chapter.sections || []).forEach(function (section) {
        topics[section.id] = true;
      });
    });
    return {
      version: 1,
      companyName: "",
      reportYear: "",
      topics: topics,
      values: {},
      tables: {},
      extras: {},
      repeaters: {},
      sources: { companyName: null, reportYear: null, values: {}, tables: {} },
      scan: null
    };
  }

  function cleanSource(source) {
    if (!source || typeof source !== "object") return null;
    var locator = source.locator == null ? "" : String(source.locator).trim();
    if (!locator) return null;
    return {
      file: source.file == null ? "" : String(source.file),
      kind: source.kind == null ? "" : String(source.kind),
      locator: locator,
      original: source.original == null ? "" : String(source.original),
      edited: !!source.edited
    };
  }

  function cleanSources(raw) {
    var sources = { companyName: null, reportYear: null, values: {}, tables: {} };
    if (!raw || typeof raw !== "object") return sources;
    sources.companyName = cleanSource(raw.companyName);
    sources.reportYear = cleanSource(raw.reportYear);
    if (raw.values && typeof raw.values === "object") {
      Object.keys(raw.values).forEach(function (id) {
        var source = cleanSource(raw.values[id]);
        if (source) sources.values[id] = source;
      });
    }
    if (raw.tables && typeof raw.tables === "object") {
      Object.keys(raw.tables).forEach(function (tableId) {
        var rows = raw.tables[tableId];
        if (!rows || typeof rows !== "object") return;
        Object.keys(rows).forEach(function (rowId) {
          var cols = rows[rowId];
          if (!cols || typeof cols !== "object") return;
          Object.keys(cols).forEach(function (colId) {
            var source = cleanSource(cols[colId]);
            if (!source) return;
            if (!sources.tables[tableId]) sources.tables[tableId] = {};
            if (!sources.tables[tableId][rowId]) sources.tables[tableId][rowId] = {};
            sources.tables[tableId][rowId][colId] = source;
          });
        });
      });
    }
    return sources;
  }

  function normalizeState(raw, chapters) {
    var next = emptyState(chapters);
    if (!raw || typeof raw !== "object") return next;
    next.companyName = raw.companyName == null ? "" : String(raw.companyName);
    next.reportYear = raw.reportYear == null ? "" : String(raw.reportYear);
    next.values = raw.values && typeof raw.values === "object" && !Array.isArray(raw.values) ? raw.values : {};
    next.tables = raw.tables && typeof raw.tables === "object" && !Array.isArray(raw.tables) ? raw.tables : {};
    next.extras = raw.extras && typeof raw.extras === "object" && !Array.isArray(raw.extras) ? raw.extras : {};
    next.repeaters = raw.repeaters && typeof raw.repeaters === "object" && !Array.isArray(raw.repeaters) ? raw.repeaters : {};
    next.sources = cleanSources(raw.sources);
    next.scan = raw.scan && typeof raw.scan === "object" ? raw.scan : null;
    if (raw.topics && typeof raw.topics === "object") {
      Object.keys(next.topics).forEach(function (id) {
        if (Object.prototype.hasOwnProperty.call(raw.topics, id)) {
          next.topics[id] = !!raw.topics[id];
        }
      });
    }
    return next;
  }

  function prep(state) {
    var source = state || {};
    if (!source.values || typeof source.values !== "object") source.values = {};
    if (!source.tables || typeof source.tables !== "object") source.tables = {};
    if (!source.extras || typeof source.extras !== "object") source.extras = {};
    if (!source.repeaters || typeof source.repeaters !== "object") source.repeaters = {};
    if (!source.sources || typeof source.sources !== "object") {
      source.sources = { companyName: null, reportYear: null, values: {}, tables: {} };
    }
    if (!source.sources.values) source.sources.values = {};
    if (!source.sources.tables) source.sources.tables = {};
    if (!source.topics || typeof source.topics !== "object") source.topics = {};
    if (source.companyName == null) source.companyName = "";
    if (source.reportYear == null) source.reportYear = "";
    return source;
  }

  function getValue(state, id) {
    if (!state.values || !Object.prototype.hasOwnProperty.call(state.values, id)) return "";
    var value = state.values[id];
    return value == null ? "" : value;
  }

  function readSource(state, key) {
    var sources = state && state.sources;
    if (!sources || !key) return null;
    if (key === "company") return sources.companyName || null;
    if (key === "year") return sources.reportYear || null;
    if (key.indexOf("v:") === 0) return (sources.values || {})[key.slice(2)] || null;
    if (key.indexOf("c:") === 0) {
      var parts = key.split(":");
      var table = (sources.tables || {})[parts[1]] || {};
      var row = table[parts[2]] || {};
      return row[parts.slice(3).join(":")] || null;
    }
    return null;
  }

  function citeText(source) {
    if (!source || !source.locator) return "";
    return source.locator + (source.edited ? "；填寫人已修改" : "");
  }

  function sameOriginal(source, value) {
    if (!source) return false;
    if (Array.isArray(value)) return value.join("、") === source.original;
    return String(value == null ? "" : value).trim() === source.original;
  }

  function touchSource(state, key, value) {
    var source = readSource(state, key);
    if (!source) return;
    source.edited = !sameOriginal(source, value);
  }

  function clearSource(state, key) {
    if (!state.sources || !key) return;
    if (key === "company") state.sources.companyName = null;
    else if (key === "year") state.sources.reportYear = null;
    else if (key.indexOf("v:") === 0) delete state.sources.values[key.slice(2)];
    else if (key.indexOf("c:") === 0) {
      var parts = key.split(":");
      var table = state.sources.tables[parts[1]];
      var row = table && table[parts[2]];
      if (row) delete row[parts.slice(3).join(":")];
    }
  }

  function getCell(state, tableId, rowId, colId) {
    var table = state.tables && state.tables[tableId];
    if (!table || !table[rowId]) return "";
    var value = table[rowId][colId];
    return value == null ? "" : String(value);
  }

  function columnsOf(field, state) {
    if (field.yearOffsets) {
      return field.yearOffsets.map(function (offset) {
        return {
          id: "y" + String(offset),
          offset: offset,
          label: yearHeading(state.reportYear, offset)
        };
      });
    }
    return (field.columns || []).map(function (column) {
      return { id: column.id, label: column.label };
    });
  }

  function rowLabel(row) {
    if (row.unit && String(row.label).indexOf(row.unit) === -1) {
      return row.label + "（" + row.unit + "）";
    }
    return row.label;
  }

  function extraRows(state, tableId) {
    var rows = state.extras && state.extras[tableId];
    return Array.isArray(rows) ? rows : [];
  }

  function repeaterRows(state, repeaterId) {
    var rows = state.repeaters && state.repeaters[repeaterId];
    return Array.isArray(rows) ? rows : [];
  }

  function objectHasValue(record) {
    if (!record || typeof record !== "object") return false;
    var keys = Object.keys(record);
    for (var i = 0; i < keys.length; i++) {
      if (!isBlank(record[keys[i]])) return true;
    }
    return false;
  }

  function extraHasContent(row) {
    if (!row) return false;
    if (!isBlank(row.name)) return true;
    return objectHasValue(row.cells);
  }

  function repeaterHasContent(row, fields) {
    if (!row) return false;
    var list = fields || [];
    for (var i = 0; i < list.length; i++) {
      if (!isBlank(row[list[i].id])) return true;
    }
    return false;
  }

  function fieldHasContent(field, state) {
    if (field.type === "table") {
      var columns = columnsOf(field, state);
      var rows = (field.rows || []).concat(field.footerRows || []);
      for (var r = 0; r < rows.length; r++) {
        for (var c = 0; c < columns.length; c++) {
          if (!isBlank(getCell(state, field.id, rows[r].id, columns[c].id))) return true;
        }
      }
      var extras = extraRows(state, field.id);
      for (var i = 0; i < extras.length; i++) {
        if (extraHasContent(extras[i])) return true;
      }
      return false;
    }
    if (field.type === "repeater") {
      var repeated = repeaterRows(state, field.id);
      for (var j = 0; j < repeated.length; j++) {
        if (repeaterHasContent(repeated[j], field.fields)) return true;
      }
      return false;
    }
    if (field.type === "checks") {
      var picked = getValue(state, field.id);
      return Array.isArray(picked) && picked.filter(function (item) { return !isBlank(item); }).length > 0;
    }
    return !isBlank(getValue(state, field.id));
  }

  function isFieldVisible(field, state) {
    if (!field.visibleWhen) return true;
    return getValue(state, field.visibleWhen.field) === field.visibleWhen.equals;
  }

  function clusterActive(cluster, state) {
    var fields = cluster.fields || [];
    for (var i = 0; i < fields.length; i++) {
      if (!isFieldVisible(fields[i], state)) continue;
      if (fieldHasContent(fields[i], state)) return true;
    }
    return false;
  }

  function clusterShown(cluster, state) {
    if (!cluster.optional) return true;
    return clusterActive(cluster, state);
  }

  function sectionOn(state, section) {
    return !!(state.topics && state.topics[section.id]);
  }

  function indexFields(chapters) {
    var map = {};
    (chapters || []).forEach(function (chapter) {
      (chapter.sections || []).forEach(function (section) {
        (section.parts || []).forEach(function (part) {
          (part.clusters || []).forEach(function (cluster) {
            (cluster.fields || []).forEach(function (field) {
              map[field.id] = field;
            });
          });
        });
      });
    });
    return map;
  }

  function scalarText(field, state) {
    var value = getValue(state, field.id);
    if (field && field.type === "checks") {
      var list = Array.isArray(value) ? value.filter(function (item) { return !isBlank(item); }) : [];
      if (!list.length) return { text: GAP, gap: true };
      return { text: list.join("、"), gap: false };
    }
    if (isBlank(value)) return { text: GAP, gap: true };
    return { text: String(value).trim(), gap: false };
  }

  function unitAtStart(text) {
    var raw = String(text || "");
    if (raw.indexOf("年度") === 0) return "年度";
    if (raw.indexOf("個月") === 0) return "";
    var first = raw.charAt(0);
    if (first !== "年" && first !== "月" && first !== "日") return "";
    var next = raw.charAt(1);
    if (first === "年" && (next === "底" || next === "初" || next === "中")) return "";
    if (first === "月" && next === "份") return "";
    if (first === "日" && (next === "期" || next === "曆")) return "";
    return first;
  }

  function valueEndsWithUnit(value, unit) {
    var text = String(value == null ? "" : value).trim();
    if (!text || !unit) return false;
    if (unit === "年度") return text.slice(-2) === "年度" || text.slice(-1) === "年";
    return text.slice(-unit.length) === unit;
  }

  function dropDuplicateUnits(pieces) {
    var i;
    for (i = 0; i < pieces.length - 1; i++) {
      var current = pieces[i];
      var next = pieces[i + 1];
      if (!next || !next.literal) continue;
      var unit = unitAtStart(next.text);
      if (!unit) continue;
      var blankGap = current.gap && String(current.text || "") === GAP;
      var alreadyHasUnit = !current.gap && valueEndsWithUnit(current.text, unit);
      if (blankGap || alreadyHasUnit) next.text = String(next.text).slice(unit.length);
    }
    return pieces;
  }

  function renderToken(token, state, fieldIndex) {
    if (typeof token === "string") return { text: token, gap: false, literal: true };
    if (!token) return { text: "", gap: false };
    if (token.year !== undefined) return yearToken(state.reportYear, token.year);
    if (token.field) {
      var field = fieldIndex[token.field];
      var shown = field
        ? scalarText(field, state)
        : (isBlank(getValue(state, token.field))
          ? { text: GAP, gap: true }
          : { text: String(getValue(state, token.field)).trim(), gap: false });
      if (token.omitIfBlank && shown.gap) return { omit: true };
      if (!shown.gap) shown.cite = citeText(readSource(state, "v:" + token.field));
      return shown;
    }
    if (token.cell) {
      var raw = getCell(state, token.cell.table, token.cell.row, token.cell.col);
      if (isBlank(raw)) return { text: GAP, gap: true };
      return {
        text: String(raw).trim(),
        gap: false,
        cite: citeText(readSource(state, "c:" + token.cell.table + ":" + token.cell.row + ":" + token.cell.col))
      };
    }
    return { text: "", gap: false };
  }

  function renderParagraph(parts, state, fieldIndex) {
    if (!parts || !parts.length) return null;
    var pieces = [];
    var saw = false;
    for (var i = 0; i < parts.length; i++) {
      var piece = renderToken(parts[i], state, fieldIndex);
      if (piece.omit) continue;
      saw = true;
      pieces.push(piece);
    }
    if (!saw) return null;
    return dropDuplicateUnits(pieces);
  }

  function chooseProse(cluster, state) {
    if (cluster.variants && cluster.variants.length) {
      for (var i = 0; i < cluster.variants.length; i++) {
        var variant = cluster.variants[i];
        if (variant.when && getValue(state, variant.when.field) === variant.when.equals) {
          return variant.prose || [];
        }
      }
      for (var j = 0; j < cluster.variants.length; j++) {
        if (cluster.variants[j].default) return cluster.variants[j].prose || [];
      }
    }
    return cluster.prose || [];
  }

  function footnoteParts(note) {
    if (!note) return null;
    if (note.parts) return note.parts;
    return note;
  }

  function gatherRefs(prose, footnotes) {
    var ids = {};
    function walk(parts) {
      (parts || []).forEach(function (part) {
        if (part && part.field) ids[part.field] = true;
      });
    }
    (prose || []).forEach(walk);
    (footnotes || []).forEach(function (note) {
      if (note && note.whenField) ids[note.whenField] = true;
      walk(footnoteParts(note));
    });
    return ids;
  }

  function buildTableModel(field, state) {
    var columns = columnsOf(field, state);
    var body = [];
    function pushDefined(row, kind) {
      body.push({
        label: rowLabel(row),
        kind: kind,
        cells: columns.map(function (column) {
          var raw = getCell(state, field.id, row.id, column.id);
          if (isBlank(raw)) return { text: GAP, gap: true };
          return {
            text: String(raw).trim(),
            gap: false,
            cite: citeText(readSource(state, "c:" + field.id + ":" + row.id + ":" + column.id))
          };
        })
      });
    }
    (field.rows || []).forEach(function (row) { pushDefined(row, "body"); });
    extraRows(state, field.id).forEach(function (extra) {
      if (!extraHasContent(extra)) return;
      body.push({
        label: isBlank(extra.name) ? GAP : String(extra.name).trim(),
        kind: "extra",
        labelGap: isBlank(extra.name),
        cells: columns.map(function (column) {
          var raw = extra.cells ? extra.cells[column.id] : "";
          if (isBlank(raw)) return { text: GAP, gap: true };
          return { text: String(raw).trim(), gap: false };
        })
      });
    });
    (field.footerRows || []).forEach(function (row) { pushDefined(row, "footer"); });
    return {
      id: field.id,
      title: field.label,
      caption: field.caption || "",
      note: field.tableNote || "",
      columns: columns,
      rows: body
    };
  }

  function buildRepeaterModel(field, state) {
    var rows = repeaterRows(state, field.id).filter(function (row) {
      return repeaterHasContent(row, field.fields);
    });
    if (!rows.length) return null;
    return {
      title: field.label,
      columns: (field.fields || []).map(function (sub) {
        return {
          id: sub.id,
          label: sub.unit ? sub.label + "（" + sub.unit + "）" : sub.label
        };
      }),
      rows: rows.map(function (row) {
        return {
          cells: (field.fields || []).map(function (sub) {
            var raw = row[sub.id];
            if (isBlank(raw)) {
              if (sub.required || sub.type === "number") return { text: GAP, gap: true };
              return { text: "", gap: false };
            }
            return { text: String(raw).trim(), gap: false };
          })
        };
      })
    };
  }

  function leftoverParagraph(field, state) {
    var shown = scalarText(field, state);
    if (!field.required && shown.gap) return null;
    var label = field.label;
    if (field.unit && label.indexOf(field.unit) === -1) label += "（" + field.unit + "）";
    if (!shown.gap) shown.cite = citeText(readSource(state, "v:" + field.id));
    return [{ text: label + "：", gap: false }, shown];
  }

  function buildDraft(chapters, rawState) {
    var state = prep(rawState);
    var fieldIndex = indexFields(chapters);
    var chaptersOut = [];
    (chapters || []).forEach(function (chapter) {
      var sectionsOut = [];
      (chapter.sections || []).forEach(function (section) {
        if (!sectionOn(state, section)) return;
        var partsOut = [];
        (section.parts || []).forEach(function (part) {
          var groupsOut = [];
          GROUP_ORDER.forEach(function (groupId) {
            var clusters = (part.clusters || []).filter(function (cluster) {
              return cluster.group === groupId && clusterShown(cluster, state);
            });
            if (!clusters.length) return;
            groupsOut.push({
              id: groupId,
              title: GROUP_TITLE[groupId],
              clusters: clusters.map(function (cluster) {
                var prose = chooseProse(cluster, state);
                var refs = gatherRefs(prose, cluster.footnotes);
                var paragraphs = [];
                prose.forEach(function (paragraph) {
                  var rendered = renderParagraph(paragraph, state, fieldIndex);
                  if (rendered) paragraphs.push(rendered);
                });
                (cluster.fields || []).forEach(function (field) {
                  if (!isFieldVisible(field, state)) return;
                  if (field.type === "table" || field.type === "repeater") return;
                  if (refs[field.id]) return;
                  var extra = leftoverParagraph(field, state);
                  if (extra) paragraphs.push(extra);
                });
                var tables = [];
                var repeaters = [];
                (cluster.fields || []).forEach(function (field) {
                  if (!isFieldVisible(field, state)) return;
                  if (field.type === "table") tables.push(buildTableModel(field, state));
                  if (field.type === "repeater") {
                    var repeated = buildRepeaterModel(field, state);
                    if (repeated) repeaters.push(repeated);
                  }
                });
                var footnotes = [];
                (cluster.footnotes || []).forEach(function (note) {
                  if (note && note.whenField && isBlank(getValue(state, note.whenField))) return;
                  var renderedNote = renderParagraph(footnoteParts(note), state, fieldIndex);
                  if (renderedNote) footnotes.push(renderedNote);
                });
                return {
                  handbookItem: cluster.handbookItem,
                  paragraphs: paragraphs,
                  tables: tables,
                  repeaters: repeaters,
                  footnotes: footnotes
                };
              })
            });
          });
          if (!groupsOut.length) return;
          partsOut.push({
            code: part.code,
            title: part.title,
            showHeading: !!part.showHeading,
            groups: groupsOut
          });
        });
        if (!partsOut.length) return;
        sectionsOut.push({ code: section.code, title: section.title, parts: partsOut });
      });
      if (!sectionsOut.length) return;
      chaptersOut.push({
        number: chapter.number,
        title: chapter.title,
        heading: chapter.number + "　" + chapter.title,
        sections: sectionsOut
      });
    });

    var companyBlank = isBlank(state.companyName);
    var year = yearToken(state.reportYear, 0);
    var model = {
      company: {
        text: companyBlank ? GAP : String(state.companyName).trim(),
        gap: companyBlank,
        cite: companyBlank ? "" : citeText(readSource(state, "company"))
      },
      year: year,
      chapters: chaptersOut
    };
    if (!year.gap) model.year.cite = citeText(readSource(state, "year"));
    model.text = draftToText(model);
    model.fragment = draftBodyHtml(model);
    model.html = draftDocument(model);
    return model;
  }

  function piecesText(pieces) {
    return pieces.map(function (piece) {
      return piece.text + (piece.cite ? "〔出處：" + piece.cite + "〕" : "");
    }).join("");
  }

  function sourceLines(table) {
    var lines = [];
    table.rows.forEach(function (row) {
      row.cells.forEach(function (cell, index) {
        if (!cell.cite) return;
        var column = table.columns[index] ? table.columns[index].label : "";
        lines.push("出處：" + row.label + "／" + column + "：" + cell.cite);
      });
    });
    return lines;
  }

  function pushBlock(lines, text) {
    String(text).split(/\r?\n/).forEach(function (line) {
      lines.push(line);
    });
  }

  function flatCell(text) {
    return String(text).replace(/[\r\n]+/g, " ").replace(/｜/g, "／");
  }

  function draftToText(model) {
    var lines = [];
    var yearText = model.year.gap ? GAP : model.year.text;
    lines.push(model.company.text + (model.company.cite ? "〔出處：" + model.company.cite + "〕" : "") + " " + yearText + (model.year.cite ? "〔出處：" + model.year.cite + "〕" : "") + "年度永續報告書");
    lines.push("永續報告書草稿");
    lines.push("");
    lines.push("本草稿只放入本次有勾選的重大主題，並依第 1 章到第 7 章的順序排列。沒有填寫的內容以「待補」表示。數字沒有被估算、換算或加總。");
    lines.push("");
    if (!model.chapters.length) {
      lines.push("本次沒有勾選任何重大主題，所以這裡沒有第 1 章到第 7 章的內文。");
      lines.push("");
    }
    model.chapters.forEach(function (chapter) {
      lines.push(chapter.heading);
      lines.push("");
      chapter.sections.forEach(function (section) {
        lines.push(section.code + "　" + section.title);
        lines.push("");
        section.parts.forEach(function (part) {
          if (part.showHeading) {
            lines.push(part.code + "　" + part.title);
            lines.push("");
          }
          part.groups.forEach(function (group) {
            lines.push("〈" + group.title + "〉");
            lines.push("");
            group.clusters.forEach(function (cluster) {
              lines.push("【" + cluster.handbookItem + "】");
              cluster.paragraphs.forEach(function (paragraph) {
                pushBlock(lines, piecesText(paragraph));
                lines.push("");
              });
              cluster.tables.forEach(function (table) {
                lines.push(table.title);
                if (table.caption) lines.push(table.caption);
                lines.push(["項目"].concat(table.columns.map(function (column) { return column.label; })).join("｜"));
                table.rows.forEach(function (row) {
                  lines.push([flatCell(row.label)].concat(row.cells.map(function (cell) {
                    return flatCell(cell.text);
                  })).join("｜"));
                });
                if (table.note) pushBlock(lines, table.note);
                sourceLines(table).forEach(function (line) { lines.push(line); });
                lines.push("");
              });
              cluster.repeaters.forEach(function (repeater) {
                lines.push(repeater.title);
                lines.push(repeater.columns.map(function (column) { return column.label; }).join("｜"));
                repeater.rows.forEach(function (row) {
                  lines.push(row.cells.map(function (cell) { return flatCell(cell.text); }).join("｜"));
                });
                lines.push("");
              });
              cluster.footnotes.forEach(function (note) {
                pushBlock(lines, piecesText(note));
              });
              if (cluster.footnotes.length) lines.push("");
            });
          });
        });
      });
    });
    lines.push("（本檔由離線撰寫工具產生。空白以待補表示，系統未估算、換算或加總。）");
    return lines.join("\r\n");
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function piecesHtml(pieces) {
    return pieces.map(function (piece) {
      if (piece.gap) return '<span class="gap">待補</span>';
      return esc(piece.text) + (piece.cite ? '<span class="cite">〔出處：' + esc(piece.cite) + "〕</span>" : "");
    }).join("");
  }

  function tableHtml(table) {
    var html = '<table><caption>' + esc(table.title + (table.caption ? "　" + table.caption : "")) + "</caption><thead><tr><th>項目</th>";
    table.columns.forEach(function (column) {
      html += "<th>" + esc(column.label) + "</th>";
    });
    html += "</tr></thead><tbody>";
    table.rows.forEach(function (row) {
      html += "<tr><th scope=\"row\">" + (row.labelGap ? '<span class="gap">待補</span>' : esc(row.label)) + "</th>";
      row.cells.forEach(function (cell) {
        html += "<td>" + (cell.gap ? '<span class="gap">待補</span>' : esc(cell.text)) + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table>";
    if (table.note) html += "<p class=\"note\">" + esc(table.note) + "</p>";
    sourceLines(table).forEach(function (line) {
      html += "<p class=\"cite\">" + esc(line) + "</p>";
    });
    return html;
  }

  function draftBodyHtml(model) {
    var yearHtml = model.year.gap ? '<span class="gap">待補</span>' : esc(model.year.text);
    var companyHtml = model.company.gap ? '<span class="gap">待補</span>' : esc(model.company.text);
    var html = "<h1>" + companyHtml
      + (model.company.cite ? '<span class="cite">〔出處：' + esc(model.company.cite) + "〕</span>" : "")
      + " " + yearHtml
      + (model.year.cite ? '<span class="cite">〔出處：' + esc(model.year.cite) + "〕</span>" : "")
      + "年度永續報告書</h1>";
    html += "<p class=\"doc-kind\">永續報告書草稿</p>";
    html += "<p class=\"note\">本草稿只放入本次有勾選的重大主題，並依第 1 章到第 7 章的順序排列。沒有填寫的內容以「待補」表示。數字沒有被估算、換算或加總。</p>";
    if (!model.chapters.length) {
      html += "<p>本次沒有勾選任何重大主題，所以這裡沒有第 1 章到第 7 章的內文。</p>";
    } else {
      html += "<nav class=\"toc\" aria-label=\"目錄\"><h2>目錄</h2><ol>";
      model.chapters.forEach(function (chapter) {
        html += "<li><a href=\"#ch-" + esc(chapter.number) + "\">" + esc(chapter.heading) + "</a><ol>";
        chapter.sections.forEach(function (section) {
          html += "<li><a href=\"#sec-" + esc(section.code) + "\">" + esc(section.code + "　" + section.title) + "</a></li>";
        });
        html += "</ol></li>";
      });
      html += "</ol></nav>";
    }
    model.chapters.forEach(function (chapter) {
      html += "<h2 id=\"ch-" + esc(chapter.number) + "\"><span class=\"chap-no\">" + esc(chapter.number) + "</span>　" + esc(chapter.title) + "</h2>";
      chapter.sections.forEach(function (section) {
        html += "<h2 id=\"sec-" + esc(section.code) + "\">" + esc(section.code + "　" + section.title) + "</h2>";
        section.parts.forEach(function (part) {
          if (part.showHeading) html += "<h3 id=\"part-" + esc(part.code) + "\">" + esc(part.code + "　" + part.title) + "</h3>";
          part.groups.forEach(function (group) {
            html += "<h3>" + esc(group.title) + "</h3>";
            group.clusters.forEach(function (cluster) {
              html += "<h4>【" + esc(cluster.handbookItem) + "】</h4>";
              cluster.paragraphs.forEach(function (paragraph) {
                html += "<p>" + piecesHtml(paragraph) + "</p>";
              });
              cluster.tables.forEach(function (table) {
                html += tableHtml(table);
              });
              cluster.repeaters.forEach(function (repeater) {
                html += tableHtml({
                  title: repeater.title,
                  caption: "",
                  note: "",
                  columns: repeater.columns,
                  rows: repeater.rows.map(function (row, index) {
                    return {
                      label: "第" + (index + 1) + "列",
                      cells: row.cells
                    };
                  })
                });
              });
              cluster.footnotes.forEach(function (note) {
                html += "<p class=\"note\">" + piecesHtml(note) + "</p>";
              });
            });
          });
        });
      });
    });
    html += "<p class=\"note\">（本檔由離線撰寫工具產生。空白以待補表示，系統未估算、換算或加總。）</p>";
    return html;
  }

  var DRAFT_CSS = [
    "body{font-family:PMingLiU,MingLiU,'Songti TC','Noto Serif CJK TC',serif;color:#1c2430;line-height:1.8;margin:28px auto;max-width:860px;background:#fff;}",
    "h1{font-size:26px;margin:0 0 8px;font-weight:700;} h2{font-size:20px;margin:32px 0 10px;border-bottom:1px solid #cbb89a;padding-bottom:6px;font-weight:700;}",
    "h3{font-size:16px;margin:22px 0 4px;} h4{font-size:15px;margin:16px 0 4px;}",
    ".chap-no{color:#8a6232;font-size:1.35em;margin-right:6px;}",
    "h1,h2,h3,h4{page-break-after:avoid;break-after:avoid;}",
    "p{margin:6px 0 10px;white-space:pre-wrap;} table{border-collapse:collapse;width:100%;margin:8px 0 14px;}",
    "thead{display:table-header-group;} tfoot{display:table-footer-group;} tr{page-break-inside:avoid;break-inside:avoid;}",
    "th,td{border:1px solid #222;padding:8px 10px;vertical-align:top;font-size:14px;text-align:left;}",
    "th{background:#f3eee4;} caption{text-align:left;font-weight:700;margin-bottom:4px;}",
    ".gap{font-weight:700;text-decoration:underline;color:#8a3b12;} .note,.doc-kind,.cite{font-size:14px;}",
    ".toc{margin:12px 0 24px;padding:12px 14px;border:1px solid #e2d9cc;} .toc ol,.toc ul{list-style:none;margin:4px 0 8px;padding-left:0;} .toc ol ol{margin:4px 0 8px;padding-left:1.2rem;} .toc li{margin:4px 0;line-height:1.7;} .toc a{color:#1D3A31;text-decoration:none;} .toc a:hover{text-decoration:underline;text-decoration-color:#A9784A;}",
    "@page{margin:16mm;}",
    "@media print{body{margin:0;max-width:none;} h1,h2,h3,h4{page-break-after:avoid;break-after:avoid;} thead{display:table-header-group;} table{page-break-inside:auto;} .toc{page-break-after:always;}}"
  ].join("");

  function plainTitle(model) {
    var company = model.company.gap ? GAP : model.company.text;
    var year = model.year.gap ? GAP : model.year.text;
    return company + " " + year + "年度永續報告書草稿";
  }

  function draftDocument(model) {
    return "<!DOCTYPE html>\n<html lang=\"zh-Hant\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>"
      + esc(plainTitle(model))
      + "</title>\n<style>"
      + DRAFT_CSS
      + "</style>\n</head>\n<body>\n"
      + model.fragment
      + "\n</body>\n</html>\n";
  }

  function locationOf(section, part, cluster, label) {
    var partTitle = part.showHeading || part.code !== section.code
      ? part.code + " " + part.title
      : part.code;
    return section.code + " " + section.title + "／" + partTitle + "／" + GROUP_TITLE[cluster.group] + "／" + cluster.handbookItem + "／" + label;
  }

  function jumpOf(chapter, section, spec) {
    var jump = {
      chapter: chapter && chapter.number ? String(chapter.number) : "",
      section: section && section.id ? section.id : ""
    };
    Object.keys(spec || {}).forEach(function (key) {
      jump[key] = spec[key];
    });
    return jump;
  }

  function pushMissing(items, section, part, cluster, label, jump) {
    items.push({ text: locationOf(section, part, cluster, label), jump: jump || null });
  }

  function collectField(items, chapter, section, part, cluster, field, state) {
    if (field.type === "table") {
      var columns = columnsOf(field, state);
      function scan(row) {
        if (!row.required) return;
        columns.forEach(function (column) {
          if (isBlank(getCell(state, field.id, row.id, column.id))) {
            pushMissing(items, section, part, cluster, field.label + "／" + rowLabel(row) + "／" + column.label, jumpOf(chapter, section, {
              kind: "cell",
              table: field.id,
              row: row.id,
              col: column.id
            }));
          }
        });
      }
      (field.rows || []).forEach(scan);
      (field.footerRows || []).forEach(scan);
      extraRows(state, field.id).forEach(function (extra, index) {
        if (!extraHasContent(extra)) return;
        var name = isBlank(extra.name) ? "自訂列" + (index + 1) : String(extra.name).trim();
        if (isBlank(extra.name)) {
          pushMissing(items, section, part, cluster, field.label + "／" + name + "／名稱", jumpOf(chapter, section, {
            kind: "extra",
            table: field.id,
            index: index,
            part: "name"
          }));
        }
        columns.forEach(function (column) {
          var raw = extra.cells ? extra.cells[column.id] : "";
          if (isBlank(raw)) {
            pushMissing(items, section, part, cluster, field.label + "／" + name + "／" + column.label, jumpOf(chapter, section, {
              kind: "extra",
              table: field.id,
              index: index,
              part: "cell",
              col: column.id
            }));
          }
        });
      });
      return;
    }
    if (field.type === "repeater") {
      repeaterRows(state, field.id).forEach(function (row, index) {
        if (!repeaterHasContent(row, field.fields)) return;
        (field.fields || []).forEach(function (sub) {
          if (!sub.required) return;
          if (isBlank(row[sub.id])) {
            pushMissing(items, section, part, cluster, field.label + "／第" + (index + 1) + "列／" + sub.label, jumpOf(chapter, section, {
              kind: "rep",
              id: field.id,
              index: index,
              key: sub.id
            }));
          }
        });
      });
      return;
    }
    if (!field.required) return;
    if (field.type === "checks") {
      var picked = getValue(state, field.id);
      if (!Array.isArray(picked) || picked.filter(function (item) { return !isBlank(item); }).length === 0) {
        pushMissing(items, section, part, cluster, field.label, jumpOf(chapter, section, { kind: "field", id: field.id }));
      }
      return;
    }
    if (isBlank(getValue(state, field.id))) {
      pushMissing(items, section, part, cluster, field.label, jumpOf(chapter, section, { kind: "field", id: field.id }));
    }
  }

  function emptyCount() {
    return { filled: 0, total: 0 };
  }

  function addCount(bucket, blank) {
    if (!bucket) return;
    bucket.total += 1;
    if (!blank) bucket.filled += 1;
  }

  function countField(field, state, buckets) {
    if (field.type === "table") {
      var columns = columnsOf(field, state);
      function scan(row) {
        if (!row.required) return;
        columns.forEach(function (column) {
          var blank = isBlank(getCell(state, field.id, row.id, column.id));
          buckets.forEach(function (bucket) { addCount(bucket, blank); });
        });
      }
      (field.rows || []).forEach(scan);
      (field.footerRows || []).forEach(scan);
      extraRows(state, field.id).forEach(function (extra) {
        if (!extraHasContent(extra)) return;
        buckets.forEach(function (bucket) { addCount(bucket, isBlank(extra.name)); });
        columns.forEach(function (column) {
          var raw = extra.cells ? extra.cells[column.id] : "";
          buckets.forEach(function (bucket) { addCount(bucket, isBlank(raw)); });
        });
      });
      return;
    }
    if (field.type === "repeater") {
      repeaterRows(state, field.id).forEach(function (row) {
        if (!repeaterHasContent(row, field.fields)) return;
        (field.fields || []).forEach(function (sub) {
          if (!sub.required) return;
          buckets.forEach(function (bucket) { addCount(bucket, isBlank(row[sub.id])); });
        });
      });
      return;
    }
    if (!field.required) return;
    if (field.type === "checks") {
      var picked = getValue(state, field.id);
      var blank = !Array.isArray(picked) || picked.filter(function (item) { return !isBlank(item); }).length === 0;
      buckets.forEach(function (bucket) { addCount(bucket, blank); });
      return;
    }
    buckets.forEach(function (bucket) { addCount(bucket, isBlank(getValue(state, field.id))); });
  }

  function buildProgress(chapters, rawState) {
    var state = prep(rawState);
    var chapterCounts = {};
    var sectionCounts = {};
    (chapters || []).forEach(function (chapter) {
      chapterCounts[chapter.number] = emptyCount();
      (chapter.sections || []).forEach(function (section) {
        sectionCounts[section.id] = emptyCount();
        if (!sectionOn(state, section)) return;
        (section.parts || []).forEach(function (part) {
          (part.clusters || []).forEach(function (cluster) {
            if (!clusterShown(cluster, state)) return;
            (cluster.fields || []).forEach(function (field) {
              if (!isFieldVisible(field, state)) return;
              countField(field, state, [chapterCounts[chapter.number], sectionCounts[section.id]]);
            });
          });
        });
      });
    });
    return { chapters: chapterCounts, sections: sectionCounts };
  }

  function buildMissing(chapters, rawState) {
    var state = prep(rawState);
    var items = [];
    if (isBlank(state.companyName)) items.push({ text: "基本資料／公司名稱", jump: { kind: "company" } });
    if (isBlank(state.reportYear)) items.push({ text: "基本資料／報告年度", jump: { kind: "year" } });
    (chapters || []).forEach(function (chapter) {
      (chapter.sections || []).forEach(function (section) {
        if (!sectionOn(state, section)) return;
        (section.parts || []).forEach(function (part) {
          (part.clusters || []).forEach(function (cluster) {
            if (!clusterShown(cluster, state)) return;
            (cluster.fields || []).forEach(function (field) {
              if (!isFieldVisible(field, state)) return;
              collectField(items, chapter, section, part, cluster, field, state);
            });
          });
        });
      });
    });
    return {
      items: items,
      reminder: REMINDER,
      text: missingToText(items, state)
    };
  }

  function missingToText(items, state) {
    var company = isBlank(state.companyName) ? GAP : String(state.companyName).trim();
    var year = isBlank(state.reportYear) ? GAP : String(state.reportYear).trim();
    var lines = [];
    lines.push("缺漏清單");
    lines.push("");
    lines.push("公司名稱：" + company);
    lines.push("報告年度：" + year);
    lines.push("");
    lines.push("提醒：" + REMINDER);
    lines.push(APPENDIX_NOTE);
    lines.push("");
    lines.push("以下列出本次已勾選主題中，尚未填寫的必填項目。沒有勾選的主題不列入，也不視為缺漏。空白的數字就是待補。");
    lines.push("");
    if (!items.length) {
      lines.push("本次已勾選的主題，沒有尚未填寫的必填欄位。");
    } else {
      items.forEach(function (item, index) {
        lines.push((index + 1) + ". " + item.text);
      });
    }
    var evidence = state.scan && Array.isArray(state.scan.evidence) ? state.scan.evidence : [];
    if (evidence.length) {
      lines.push("");
      lines.push("建議佐證（依章節對照表。這不是報告書欄位，掃描時只看檔名和標題，沒有看到就列在下面）：");
      var missingEvidence = evidence.filter(function (item) { return !item.seen; });
      var seenEvidence = evidence.filter(function (item) { return item.seen; });
      if (!missingEvidence.length) {
        lines.push("這次掃描的檔名或標題，已對上全部列出的建議佐證。");
      } else {
        missingEvidence.forEach(function (item, index) {
          lines.push((index + 1) + ". " + item.code + " " + item.title + "：" + item.text);
        });
      }
      if (seenEvidence.length) {
        lines.push("");
        lines.push("已在檔名或標題看到：");
        seenEvidence.forEach(function (item, index) {
          lines.push((index + 1) + ". " + item.code + " " + item.title + "：" + item.text + "　出處：" + item.where);
        });
      }
    }
    lines.push("");
    lines.push("提醒：" + REMINDER);
    lines.push(APPENDIX_NOTE);
    return lines.join("\r\n");
  }

  function withBom(text) {
    return "\uFEFF" + String(text);
  }

  function sanitize(value) {
    var text = String(value || "").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "").trim();
    text = text.replace(/[. ]+$/g, "");
    if (text.length > 40) text = text.slice(0, 40);
    return text;
  }

  function fileBase(state, chapters) {
    var company = sanitize(state && state.companyName) || "未填公司";
    var year = sanitize(state && state.reportYear) || "未填年度";
    if (company.indexOf("永續報告書") !== -1) return company + "_" + year;
    return company + "_" + year + "_永續報告書";
  }

  function serializeBackup(state) {
    return JSON.stringify({ app: APP_ID, version: 1, state: state }, null, 2);
  }

  function parseBackup(text) {
    var cleaned = String(text || "").replace(/^\uFEFF/, "");
    var data;
    try {
      data = JSON.parse(cleaned);
    } catch (error) {
      throw new Error("這個檔案不是可讀的 JSON 備份。");
    }
    if (!data || data.app !== APP_ID || !data.state || typeof data.state !== "object") {
      throw new Error("這個 JSON 不是本工具的備份檔。請選擇由「匯出備份」產生的檔案。");
    }
    return data.state;
  }

  root.ESGReport = {
    GROUP_ORDER: GROUP_ORDER,
    GROUP_TITLE: GROUP_TITLE,
    REMINDER: REMINDER,
    APPENDIX_NOTE: APPENDIX_NOTE,
    GAP: GAP,
    APP_ID: APP_ID,
    isBlank: isBlank,
    parseYear: parseYear,
    yearHeading: yearHeading,
    columnsOf: columnsOf,
    rowLabel: rowLabel,
    emptyState: emptyState,
    normalizeState: normalizeState,
    buildDraft: buildDraft,
    buildMissing: buildMissing,
    buildProgress: buildProgress,
    withBom: withBom,
    fileBase: fileBase,
    serializeBackup: serializeBackup,
    parseBackup: parseBackup,
    readSource: readSource,
    touchSource: touchSource,
    clearSource: clearSource,
    citeText: citeText
  };
})(typeof window !== "undefined" ? window : globalThis);
