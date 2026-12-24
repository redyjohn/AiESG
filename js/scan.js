/* 只在出處對得上時帶入空白欄位。對不上、有兩個不同數字、或要換算的，保持空白。
   不把儲存格相加，不把百分比小數換回百分數，也不把日期序號換成日期。 */
(function (root) {
  "use strict";

  var EXTRA_VALUE_KEYS = {
    company: ["公司名稱"],
    year: ["報告年度"],
    c101_letter: ["董事長的話", "董事長致詞", "經營者致詞"],
    c401_rev: ["營收"],
    c602a_baseYear: ["溫室氣體減量基準年", "減量基準年"],
    c602a_t2030: ["2030年目標", "2030減量目標"],
    c602a_t2050: ["2050年目標", "2050減量目標", "2050淨零目標"],
    c602_unit: ["排放密集度單位", "排放強度單位"],
    c603a_base: ["節約量基準年", "節能基準年"]
  };

  var EXTRA_ROW_KEYS = {
    "t602_ghg/scope1": ["範疇1", "scope1", "scope 1", "類別一", "類別1"],
    "t602_ghg/scope2": ["範疇2", "scope2", "scope 2", "類別二", "類別2"],
    "t602_ghg/scope3": ["範疇3", "scope3", "scope 3", "類別三", "類別3"],
    "t602_ghg/total": ["溫室氣體總排放量", "溫室氣體排放總量"],
    "t602_ghg/intensity": ["排放強度", "溫室氣體排放強度", "溫室氣體排放密集度"]
  };

  var TABLE_CONTEXT = {
    t102_chain: ["價值鏈"],
    t203_div: ["董事會成員", "多元化"],
    t203_pay: ["薪酬比率"],
    t401_fin: ["財務表現", "經濟價值", "經濟績效"],
    t405_fine: ["罰鍰"],
    t409_audit: ["供應商", "稽核"],
    t501_emp: ["員工結構", "員工組成"],
    t501_non: ["非員工"],
    t501_turn: ["新進", "離職"],
    t501_div: ["員工多元化", "多元化"],
    t501_local: ["高階管理", "當地居民"],
    t501_pay: ["非經理人", "薪資"],
    t501_parent: ["育嬰"],
    t501_gap: ["薪酬差異", "男女員工"],
    t501_train: ["教育訓練", "受訓時數"],
    t502_emp: ["員工職業傷害", "職業病"],
    t502_non: ["非員工職業傷害"],
    t602_ghg: ["溫室氣體", "排放量"],
    t602_assure: ["確信"],
    t603_save: ["節約", "節能"],
    t603_use: ["能源消耗", "能源使用", "用電", "用油"],
    t603_out: ["組織外部"],
    t604_in: ["取水"],
    t604_out: ["排水"],
    t604_stress: ["水資源壓力", "壓力地區"],
    t605_year: ["廢棄物產生", "事業廢棄物", "廢棄物總"],
    t605_rec: ["回收"],
    t605_dir: ["直接處置", "焚化", "掩埋"]
  };

  function norm(value) {
    return String(value == null ? "" : value)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/（[^）]*）/g, "")
      .replace(/\([^)]*\)/g, "")
      .replace(/[：:．.、,，/／\\\-－—_]/g, "");
  }

  function blank(value) {
    return root.ESGReport ? root.ESGReport.isBlank(value) : String(value == null ? "" : value).trim() === "";
  }

  function addKey(map, key, slot) {
    var name = norm(key);
    if (!name) return;
    if (!map[name]) map[name] = [];
    if (map[name].indexOf(slot) === -1) map[name].push(slot);
  }

  function buildCatalog(chapters) {
    var valueSlots = [];
    var rowSlots = [];
    valueSlots.push({ kind: "company", id: "company", type: "text", label: "公司名稱", keys: EXTRA_VALUE_KEYS.company.slice() });
    valueSlots.push({ kind: "year", id: "year", type: "year", label: "報告年度", keys: EXTRA_VALUE_KEYS.year.slice() });
    (chapters || []).forEach(function (chapter) {
      (chapter.sections || []).forEach(function (section) {
        (section.parts || []).forEach(function (part) {
          (part.clusters || []).forEach(function (cluster) {
            (cluster.fields || []).forEach(function (field) {
              if (field.type === "table") {
                (field.rows || []).concat(field.footerRows || []).forEach(function (row) {
                  var slot = {
                    kind: "cell",
                    table: field.id,
                    row: row.id,
                    label: row.label,
                    unit: row.unit || "",
                    type: "number",
                    yearOffsets: field.yearOffsets || null,
                    columns: field.columns || null,
                    context: TABLE_CONTEXT[field.id] || [],
                    chapter: chapter.number,
                    section: section.id,
                    keys: [row.label].concat(EXTRA_ROW_KEYS[field.id + "/" + row.id] || [])
                  };
                  rowSlots.push(slot);
                });
                return;
              }
              if (field.type === "repeater") return;
              var slot = {
                kind: "value",
                id: field.id,
                type: field.type,
                label: field.label,
                unit: field.unit || "",
                options: field.options || null,
                chapter: chapter.number,
                section: section.id,
                keys: [field.label].concat(EXTRA_VALUE_KEYS[field.id] || [])
              };
              valueSlots.push(slot);
            });
          });
        });
      });
    });
    var valueKeys = {};
    var rowKeys = {};
    valueSlots.forEach(function (slot) {
      slot.keys.forEach(function (key) { addKey(valueKeys, key, slot); });
    });
    rowSlots.forEach(function (slot) {
      slot.keys.forEach(function (key) {
        addKey(rowKeys, key, slot);
        var stripped = norm(key).replace(/排放量$/, "");
        if (stripped && stripped !== norm(key)) addKey(rowKeys, stripped, slot);
      });
    });
    return { valueSlots: valueSlots, rowSlots: rowSlots, valueKeys: valueKeys, rowKeys: rowKeys };
  }

  function lookup(map, label) {
    var name = norm(label);
    if (map[name]) return map[name].slice();
    var stripped = name.replace(/排放量$/, "");
    if (stripped && stripped !== name && map[stripped]) return map[stripped].slice();
    return [];
  }

  function narrow(slots, context) {
    if (slots.length <= 1) return slots;
    var ctx = String(context || "");
    var matched = slots.filter(function (slot) {
      return (slot.context || []).some(function (word) { return word && ctx.indexOf(word) !== -1; });
    });
    return matched.length === 1 ? matched : [];
  }

  function cleanNumber(text, unit) {
    var raw = String(text || "").trim();
    var compact = raw.replace(/\s+/g, "");
    if (!compact) return null;
    if (/約|估計|大約|超過|不到|以上|以下|約為/.test(compact)) return null;
    var matched = compact.match(/^([+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)(.*)$/);
    if (!matched) return null;
    var rest = matched[2];
    if (!rest) return matched[1];
    var restNorm = norm(rest);
    var unitNorm = norm(unit || "");
    if (rest === "%" || rest === "％") {
      if (!unitNorm || unitNorm === "%" || unitNorm === "％") return matched[1];
      return null;
    }
    if (unitNorm && restNorm === unitNorm) return matched[1];
    if (!unitNorm && restNorm) return null;
    if (unitNorm && restNorm && restNorm !== unitNorm) return null;
    return null;
  }

  function cleanYear(text) {
    var trimmed = String(text || "").trim();
    var matched = trimmed.match(/^(\d{3,4})\s*年?$/);
    if (!matched) return null;
    return matched[1];
  }

  function cleanText(text) {
    var trimmed = String(text || "").trim();
    if (!trimmed || trimmed.length > 2000) return null;
    if (trimmed === "—" || trimmed === "-" || trimmed === "－" || trimmed === "待補") return null;
    return trimmed;
  }

  function valueFor(slot, text) {
    if (slot.type === "number" || slot.type === "year") {
      if (slot.type === "year" || slot.unit === "年") return cleanYear(text);
      return cleanNumber(text, slot.unit);
    }
    if (slot.type === "select") {
      var wanted = norm(text);
      var found = (slot.options || []).filter(function (option) { return norm(option) === wanted; });
      return found.length === 1 ? found[0] : null;
    }
    if (slot.type === "checks") {
      if (/等$|等等|及其他|以及其他/.test(String(text))) return null;
      var parts = String(text).split(/[、,，;；/／]|(?:及|與|和)/).map(function (part) { return part.trim(); }).filter(Boolean);
      if (!parts.length) return null;
      var picked = [];
      for (var i = 0; i < parts.length; i++) {
        var wanted = norm(parts[i]);
        var found = (slot.options || []).filter(function (option) { return norm(option) === wanted; });
        if (found.length !== 1) return null;
        if (picked.indexOf(found[0]) === -1) picked.push(found[0]);
      }
      return picked.length ? picked : null;
    }
    return cleanText(text);
  }

  function comparable(slot, value) {
    if (Array.isArray(value)) return value.join("、");
    if (slot.type === "number" || slot.type === "year" || slot.kind === "cell") return String(value).replace(/,/g, "");
    return String(value).replace(/\s+/g, " ").trim();
  }

  function remember(bag, key, slot, value, fact) {
    if (value == null || value === "") return;
    if (!bag[key]) bag[key] = [];
    bag[key].push({ slot: slot, value: value, fact: fact, compare: comparable(slot, value) });
  }

  function splitLabel(text) {
    var raw = String(text || "").trim();
    var parts = raw.split(/\n/);
    if (parts.length >= 2) {
      var head = parts[0].trim();
      var headMatch = head.match(/^(.{1,40})[：:]\s*$/);
      if (headMatch) return { label: headMatch[1], value: parts.slice(1).join("\n").trim() };
    }
    var matched = raw.match(/^(.{1,40})[：:]\s*([\s\S]+)$/);
    if (!matched) return null;
    return { label: matched[1].trim(), value: matched[2].trim() };
  }

  function columnId(slot, colLabel, reportYear) {
    if (slot.yearOffsets) {
      var year = root.ESGReport.parseYear(reportYear);
      var trimmed = String(colLabel || "").trim();
      var matched = trimmed.match(/^(\d{3,4})\s*年?$/);
      if (matched) {
        if (year == null) return "need-year";
        var offset = parseInt(matched[1], 10) - year;
        if (slot.yearOffsets.indexOf(offset) === -1) return "";
        return "y" + String(offset);
      }
      var name = trimmed.replace(/\s+/g, "");
      var named = { "當年": 0, "本期": 0, "本年度": 0, "報告年度": 0, "前一年": -1, "去年": -1, "前兩年": -2, "前年": -2 };
      if (Object.prototype.hasOwnProperty.call(named, name)) {
        if (year == null) return "need-year";
        if (slot.yearOffsets.indexOf(named[name]) === -1) return "";
        return "y" + String(named[name]);
      }
      return "";
    }
    var wanted = norm(colLabel);
    var found = (slot.columns || []).filter(function (column) { return norm(column.label) === wanted || norm(column.id) === wanted; });
    return found.length === 1 ? found[0].id : "";
  }

  function currentValue(state, slot, colId) {
    if (slot.kind === "company") return state.companyName;
    if (slot.kind === "year") return state.reportYear;
    if (slot.kind === "value") return state.values[slot.id];
    var table = state.tables[slot.table];
    if (!table || !table[slot.row]) return "";
    return table[slot.row][colId];
  }

  function writeValue(state, slot, colId, value, source) {
    if (slot.kind === "company") state.companyName = value;
    else if (slot.kind === "year") state.reportYear = value;
    else if (slot.kind === "value") state.values[slot.id] = value;
    else {
      if (!state.tables[slot.table]) state.tables[slot.table] = {};
      if (!state.tables[slot.table][slot.row]) state.tables[slot.table][slot.row] = {};
      state.tables[slot.table][slot.row][colId] = value;
    }
    var record = {
      file: source.file || "",
      kind: source.kind || "",
      locator: source.locator,
      original: Array.isArray(value) ? value.join("、") : String(value),
      edited: false
    };
    if (slot.kind === "company") state.sources.companyName = record;
    else if (slot.kind === "year") state.sources.reportYear = record;
    else if (slot.kind === "value") state.sources.values[slot.id] = record;
    else {
      if (!state.sources.tables[slot.table]) state.sources.tables[slot.table] = {};
      if (!state.sources.tables[slot.table][slot.row]) state.sources.tables[slot.table][slot.row] = {};
      state.sources.tables[slot.table][slot.row][colId] = record;
    }
  }

  function slotKey(slot, colId) {
    if (slot.kind === "company") return "company";
    if (slot.kind === "year") return "year";
    if (slot.kind === "value") return "v:" + slot.id;
    return "c:" + slot.table + ":" + slot.row + ":" + colId;
  }

  function columnDisplay(slot, colId, reportYear) {
    if (!colId) return "";
    if (slot.yearOffsets && root.ESGReport) {
      var offset = Number(String(colId).replace(/^y/, ""));
      if (!isNaN(offset)) return root.ESGReport.yearHeading(reportYear, offset);
    }
    var columns = slot.columns || [];
    var i;
    for (i = 0; i < columns.length; i++) {
      if (columns[i].id === colId) return columns[i].label || colId;
    }
    return colId;
  }

  function slotLabel(slot, colId, reportYear) {
    var label = slot.label || slot.id;
    var column = columnDisplay(slot, colId, reportYear);
    if (column) label += "／" + column;
    return label;
  }

  function slotJump(slot, colId) {
    if (slot.kind === "company") return { kind: "company" };
    if (slot.kind === "year") return { kind: "year" };
    if (slot.kind === "value") {
      return { kind: "field", id: slot.id, chapter: slot.chapter || "", section: slot.section || "" };
    }
    return {
      kind: "cell",
      table: slot.table,
      row: slot.row,
      col: colId,
      chapter: slot.chapter || "",
      section: slot.section || ""
    };
  }

  function genericColumn(text) {
    var name = norm(text);
    return ["內容", "數值", "數據", "說明", "結果", "填寫", "值", "資料"].indexOf(name) !== -1;
  }

  function considerFact(catalog, bag, fact, reportYear, pendingYear) {
    if (!fact || fact.role === "heading") return;
    var pair = null;
    if (fact.role === "pair") pair = { label: fact.rowLabel, value: fact.text };
    else if (fact.role === "line") pair = splitLabel(fact.text);
    else if (fact.role === "cell" && fact.rowLabel && genericColumn(fact.colLabel)) pair = { label: fact.rowLabel, value: fact.text };
    if (pair && pair.label && pair.value) {
      var slots = narrow(lookup(catalog.valueKeys, pair.label), fact.context);
      if (slots.length === 1) {
        var produced = valueFor(slots[0], pair.value);
        if (produced != null) remember(bag, slotKey(slots[0]), slots[0], produced, fact);
      }
    }
    if ((fact.role === "cell" || fact.role === "pair") && fact.rowLabel) {
      var rowSlots = narrow(lookup(catalog.rowKeys, fact.rowLabel), fact.context);
      if (rowSlots.length === 1) {
        var rowSlot = rowSlots[0];
        var colId = columnId(rowSlot, fact.colLabel, reportYear);
        if (colId === "need-year") pendingYear.push(fact);
        else if (colId) {
          var number = cleanNumber(fact.text, rowSlot.unit);
          if (number != null) remember(bag, slotKey(rowSlot, colId), rowSlot, number, Object.assign({ colId: colId }, fact));
        }
      }
    }
    if (fact.role === "line" && fact.followsHeading && fact.headingText && !pair) {
      var headed = narrow(lookup(catalog.valueKeys, fact.headingText), fact.context);
      if (headed.length === 1 && headed[0].type !== "checks") {
        var fromHeading = valueFor(headed[0], fact.text);
        if (fromHeading != null) remember(bag, slotKey(headed[0]), headed[0], fromHeading, fact);
      }
    }
  }

  function evidenceSeen(item, parsed) {
    var keys = item.keys || [];
    var i;
    for (i = 0; i < parsed.length; i++) {
      var doc = parsed[i];
      if (!doc || doc.template || doc.error) continue;
      var file = doc.file || "";
      var k;
      for (k = 0; k < keys.length; k++) {
        if (keys[k] && file.indexOf(keys[k]) !== -1) return file;
      }
      var facts = doc.facts || [];
      for (var f = 0; f < facts.length; f++) {
        var fact = facts[f];
        var hay = "";
        if (fact.role === "heading") hay = fact.text || "";
        else if (fact.kind === "pdf" && String(fact.text || "").length <= 40) hay = fact.text || "";
        else if (doc.kind === "xlsx" && fact.role === "cell") hay = "";
        if (!hay) continue;
        for (k = 0; k < keys.length; k++) {
          if (keys[k] && hay.indexOf(keys[k]) !== -1) return fact.locator || file;
        }
      }
    }
    return "";
  }

  function sectionOn(state, chapters, code) {
    if (/^[1-7]$/.test(code)) return true;
    var on = false;
    (chapters || []).forEach(function (chapter) {
      (chapter.sections || []).forEach(function (section) {
        var hit = section.code === code || code.indexOf(section.code + ".") === 0;
        if (hit && state.topics && state.topics[section.id]) on = true;
      });
    });
    return on;
  }

  function apply(chapters, outline, rawState, parsed) {
    var state = root.ESGReport.normalizeState(JSON.parse(JSON.stringify(rawState || {})), chapters);
    if (!state.sources) state.sources = { companyName: null, reportYear: null, values: {}, tables: {} };
    var catalog = buildCatalog(chapters);
    var docs = parsed || [];
    var bag = {};
    var pendingYear = [];
    var notes = [];
    docs.forEach(function (doc) {
      if (!doc) return;
      if (doc.error) notes.push(doc.file + "：" + doc.error);
      if (doc.template) notes.push((doc.file || "對照表") + "：" + (doc.note || "這是章節對照範本，沒有帶入欄位。"));
      if (doc.skipped && doc.skipped.length) notes.push(doc.file + "：有 " + doc.skipped.length + " 個儲存格是日期或百分比格式，沒有換算，也沒有帶入。");
      (doc.facts || []).forEach(function (fact) {
        considerFact(catalog, bag, fact, state.reportYear, pendingYear);
      });
    });
    var filled = [];
    var conflicts = [];
    var kept = 0;
    function commit(bagNow) {
      Object.keys(bagNow).forEach(function (key) {
        var group = bagNow[key];
        var compares = [];
        group.forEach(function (item) {
          if (compares.indexOf(item.compare) === -1) compares.push(item.compare);
        });
        var slot = group[0].slot;
        var colId = group[0].fact.colId || "";
        var label = slotLabel(slot, colId, state.reportYear);
        if (compares.length !== 1) {
          conflicts.push(label + "：找到不同內容，沒有帶入。" + group.map(function (item) {
            return item.fact.locator + " 為「" + (Array.isArray(item.value) ? item.value.join("、") : item.value) + "」";
          }).join("；"));
          return;
        }
        if (!blank(currentValue(state, slot, colId))) {
          kept += 1;
          return;
        }
        var locators = [];
        group.forEach(function (item) {
          if (locators.indexOf(item.fact.locator) === -1) locators.push(item.fact.locator);
        });
        var fact = group[0].fact;
        writeValue(state, slot, colId, group[0].value, {
          file: fact.file,
          kind: fact.kind,
          locator: locators.join("；另見 ")
        });
        filled.push({
          text: label + " ← " + locators[0],
          jump: slotJump(slot, colId)
        });
      });
    }
    var yearBag = {};
    if (bag.year) yearBag.year = bag.year;
    if (bag.company) yearBag.company = bag.company;
    commit(yearBag);
    delete bag.year;
    delete bag.company;
    if (pendingYear.length && !blank(state.reportYear)) {
      pendingYear.forEach(function (fact) {
        considerFact(catalog, bag, fact, state.reportYear, []);
      });
    } else if (pendingYear.length) {
      notes.push("表格裡有年度欄位，但報告年度還是空的，這些數字沒有帶入。請先寫報告年度，或在檔案裡用「報告年度：」標明。");
    }
    commit(bag);

    var evidence = [];
    var entries = outline && outline.entries ? outline.entries : [];
    entries.forEach(function (entry) {
      if (!sectionOn(state, chapters, entry.code)) return;
      (entry.evidence || []).forEach(function (item) {
        var where = evidenceSeen(item, docs);
        evidence.push({ code: entry.code, title: entry.title, text: item.text, seen: !!where, where: where });
      });
    });
    state.scan = {
      files: docs.map(function (doc) {
        return { file: doc.file || "", template: !!doc.template, error: doc.error || "", note: doc.note || "" };
      }),
      filled: filled,
      conflicts: conflicts,
      kept: kept,
      notes: notes,
      evidence: evidence
    };
    var summary = "掃描完成。帶入 " + filled.length + " 個原本空白的欄位。";
    if (kept) summary += "已有內容的 " + kept + " 個欄位沒有覆蓋。";
    if (conflicts.length) summary += "有 " + conflicts.length + " 處因為內容不一致或對不上，沒有填。";
    summary += "其餘空白仍是待補。";
    state.scan.summary = summary;
    return { state: state, summary: summary };
  }

  root.ESGScan = {
    norm: norm,
    apply: apply,
    buildCatalog: buildCatalog
  };
})(typeof window !== "undefined" ? window : globalThis);
