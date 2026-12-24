"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.resolve(__dirname, "..");
var context = { console: console };
context.window = context;
context.globalThis = context;
vm.createContext(context);
["vendor/fflate.min.js", "js/chapters/ch1.js", "js/chapters/ch2.js", "js/chapters/ch3.js", "js/chapters/ch4.js", "js/chapters/ch5.js", "js/chapters/ch6.js", "js/chapters/ch7.js", "js/chapters.js", "js/outline.js", "js/office.js", "js/pdftext.js", "js/scan.js", "js/report.js"].forEach(function (file) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
});

var ESG = context.ESGReport;
var chapters = context.ESG_CHAPTERS;
var failed = 0;
var passed = 0;

function assert(cond, message) {
  if (!cond) {
    failed += 1;
    console.error("FAIL: " + message);
  } else {
    passed += 1;
  }
}

function eachCluster(visit) {
  chapters.forEach(function (chapter) {
    (chapter.sections || []).forEach(function (section) {
      (section.parts || []).forEach(function (part) {
        (part.clusters || []).forEach(function (cluster) {
          visit(chapter, section, part, cluster);
        });
      });
    });
  });
}

function walkTokens(node, visit) {
  if (!node) return;
  if (Array.isArray(node)) {
    node.forEach(function (item) { walkTokens(item, visit); });
    return;
  }
  if (typeof node === "string") return;
  if (node.field || node.cell || node.year !== undefined || node.omitIfBlank) visit(node);
  if (node.parts) walkTokens(node.parts, visit);
  if (node.prose) walkTokens(node.prose, visit);
  if (node.variants) node.variants.forEach(function (variant) { walkTokens(variant.prose, visit); });
  if (node.footnotes) walkTokens(node.footnotes, visit);
  if (node.when) visit({ field: node.when.field, when: true });
  if (node.whenField) visit({ field: node.whenField, when: true });
}

var ids = {};
var sectionIds = {};
var codes = [];
eachCluster(function (chapter, section, part, cluster) {
  if (!sectionIds[section.id]) {
    sectionIds[section.id] = true;
    codes.push(section.code);
  }
  (cluster.fields || []).forEach(function (field) {
    assert(!ids[field.id], "duplicate field id " + field.id);
    ids[field.id] = field;
    assert(!field.value && !field.default, "field must not be prefilled " + field.id);
    if (field.type === "table") {
      var rowIds = {};
      (field.rows || []).concat(field.footerRows || []).forEach(function (row) {
        assert(!rowIds[row.id], "duplicate row " + field.id + " " + row.id);
        rowIds[row.id] = true;
      });
      if (field.columns) {
        var colIds = {};
        field.columns.forEach(function (column) {
          assert(!colIds[column.id], "duplicate column " + field.id);
          colIds[column.id] = true;
        });
      }
    }
  });
});

eachCluster(function (chapter, section, part, cluster) {
  walkTokens(cluster, function (token) {
    if (token.field && !token.when) {
      assert(!!findField(token.field), "missing prose field " + token.field);
    }
    if (token.when && token.field) {
      assert(!!findField(token.field), "missing when field " + token.field);
    }
    if (token.cell) {
      var table = findField(token.cell.table);
      assert(!!(table && table.type === "table"), "missing table " + token.cell.table);
      if (!table) return;
      var rows = (table.rows || []).concat(table.footerRows || []);
      assert(rows.some(function (row) { return row.id === token.cell.row; }), "missing row " + token.cell.table + " " + token.cell.row);
      if (table.yearOffsets) {
        assert(token.cell.col === "y" + token.cell.col.slice(1), "year column " + token.cell.col);
        var offset = Number(token.cell.col.slice(1));
        assert(table.yearOffsets.indexOf(offset) !== -1, "offset not on table " + token.cell.col);
      } else {
        assert((table.columns || []).some(function (column) { return column.id === token.cell.col; }), "missing column " + token.cell.col);
      }
    }
  });
});

function findField(id) {
  return ids[id] || null;
}

assert(chapters.length === 7, "seven chapters loaded");
assert(chapters.map(function (chapter) { return chapter.number; }).join(",") === "1,2,3,4,5,6,7", "chapter order");
assert(codes.join(",") === "1.01,1.02,1.03,2.01,2.02,2.03,3.01,3.02,3.03,3.04,4.01,4.02,4.03,4.04,4.05,4.06,4.07,4.08,4.09,5.01,5.02,5.03,6.01,6.02,6.03,6.04,6.05,6.06,7.01,7.02,7.03,7.04,7.05,7.06", "section order " + codes.join(","));
assert(!!ids.c601_committee && !!ids.t602_ghg && !!ids.c602a_baseYear, "chapter 6 field ids kept");
["基準年", "2030 目標", "2050 目標"].forEach(function (label) {
  assert(Object.keys(ids).some(function (id) { return ids[id].label === label; }), "missing label " + label);
});
assert(ids.t602_ghg.rows.some(function (row) { return row.label.indexOf("範疇一") === 0 && row.unit === "tCO2e"; }), "scope 1 unit");
assert(ids.t602_ghg.rows.some(function (row) { return row.label.indexOf("範疇二") === 0; }), "scope 2");
assert(ids.t602_ghg.rows.some(function (row) { return row.label.indexOf("範疇三") === 0; }), "scope 3");
assert(ids.t602_ghg.rows.some(function (row) { return row.label.indexOf("排放密集度") !== -1; }), "intensity label");
assert(ids.c602_unit.hint.indexOf("tCO2e/百萬元營業額") !== -1, "intensity unit hint");

var empty = ESG.emptyState(chapters);
var draft = ESG.buildDraft(chapters, empty);
var missing = ESG.buildMissing(chapters, empty);
assert(draft.text.indexOf("ABC") === -1, "draft has ABC");
assert(draft.html.indexOf("ABC") === -1, "html has ABC");
assert(draft.text.indexOf("待補") !== -1, "blank shows 待補");
assert(draft.html.indexOf('class="gap"') !== -1, "html gap span");
assert(draft.html.indexOf('<meta charset="utf-8">') !== -1, "charset");
assert(missing.text.indexOf(ESG.REMINDER) !== -1, "reminder exact");
assert(missing.reminder === "年報附表的氣候相關資訊，數字要和永續報告書一致。", "reminder constant");
assert(missing.text.indexOf("經營者的話") !== -1, "missing chapter 1 letter");
assert(missing.text.indexOf("基準年") !== -1, "missing base year");
assert(missing.text.indexOf("範疇一") !== -1, "missing scope 1");
assert(draft.text.indexOf("1.01") !== -1 && draft.text.indexOf("7.01") !== -1, "full chapter range in draft");
assert(draft.text.indexOf("6.01") !== -1 && draft.text.indexOf("6.06") !== -1, "section order in draft");
assert(draft.text.indexOf("永續報告書草稿") !== -1, "draft title");
assert(draft.text.indexOf("標竿寫法") === -1, "tips stay out of draft");
assert(draft.text.indexOf("6.02.1") < draft.text.indexOf("6.02.2"), "ghg subsection order");
assert(draft.text.indexOf("IPCC") === -1, "optional scenario omitted");
assert(draft.text.indexOf("內部碳定價") === -1, "optional carbon price omitted");
assert(draft.html.indexOf("目錄") !== -1, "html draft has toc");
assert(draft.html.indexOf("page-break-after:avoid") !== -1, "html keeps headings with content");
assert(draft.html.indexOf("table-header-group") !== -1, "html repeats table headers");

var emptyProgress = ESG.buildProgress(chapters, empty);
var emptySlots = 0;
var emptyFilled = 0;
Object.keys(emptyProgress.sections).forEach(function (id) {
  emptySlots += emptyProgress.sections[id].total;
  emptyFilled += emptyProgress.sections[id].filled;
});
assert(emptyFilled === 0, "empty progress filled is 0");
assert(emptySlots === missing.items.length - 2, "empty progress matches missing count " + emptySlots + " vs " + (missing.items.length - 2));

var off = ESG.emptyState(chapters);
Object.keys(off.topics).forEach(function (id) { off.topics[id] = id !== "s602" ? off.topics[id] : false; });
off.topics.s602 = false;
var offDraft = ESG.buildDraft(chapters, off);
var offMissing = ESG.buildMissing(chapters, off);
assert(offDraft.text.indexOf("6.02　溫室氣體管理") === -1, "unchecked ghg omitted from draft");
assert(offDraft.text.indexOf("範疇一") === -1, "unchecked scope omitted");
assert(offMissing.text.indexOf("範疇一") === -1, "unchecked scope not missing");
assert(offMissing.text.indexOf(ESG.REMINDER) !== -1, "reminder remains");
assert(offDraft.text.indexOf("6.01") !== -1 && offDraft.text.indexOf("6.03") !== -1, "other sections stay");

var filled = ESG.emptyState(chapters);
filled.companyName = "測試公司";
filled.reportYear = "2025";
filled.topics = { s601: false, s602: true, s603: false, s604: false, s605: false, s606: false };
filled.tables.t602_ghg = { scope1: { y0: "2", "y-1": "", "y-2": "" }, scope2: { y0: "3" } };
var filledDraft = ESG.buildDraft(chapters, filled);
var totalLine = filledDraft.text.split(/\r?\n/).filter(function (line) { return line.indexOf("總排放量（tCO2e）") === 0; })[0];
var scopeLine = filledDraft.text.split(/\r?\n/).filter(function (line) { return line.indexOf("範疇一（tCO2e）") === 0; })[0];
assert(scopeLine === "範疇一（tCO2e）｜2｜待補｜待補", "scope line " + scopeLine);
assert(totalLine === "總排放量（tCO2e）｜待補｜待補｜待補", "total not summed " + totalLine);
assert(filledDraft.text.indexOf("2025年｜2024年｜2023年") !== -1, "year headings");
assert(filledDraft.text.indexOf("範疇一 2 tCO2e") !== -1, "narrative uses typed scope 1");
var filledProgress = ESG.buildProgress(chapters, filled);
assert(filledProgress.sections.s602.filled >= 2, "filled scope cells count toward progress");
var filledMissing = ESG.buildMissing(chapters, filled);
var filledSlots = 0;
var filledDone = 0;
Object.keys(filledProgress.sections).forEach(function (id) {
  filledSlots += filledProgress.sections[id].total;
  filledDone += filledProgress.sections[id].filled;
});
assert(filledSlots - filledDone === filledMissing.items.length, "filled progress matches missing count " + (filledSlots - filledDone) + " vs " + filledMissing.items.length);
assert(filledDraft.text.indexOf("範疇二 3 tCO2e") !== -1, "narrative uses typed scope 2");
assert(filledDraft.text.indexOf("5 tCO2e") === -1, "does not invent sum 5");

filled.tables.t602_ghg.scope1.y0 = "0";
var zeroDraft = ESG.buildDraft(chapters, filled);
assert(zeroDraft.text.indexOf("範疇一（tCO2e）｜0｜待補｜待補") !== -1, "zero is kept");
var zeroMissing = ESG.buildMissing(chapters, filled);
assert(!zeroMissing.items.some(function (item) { return item.text.indexOf("範疇一（tCO2e）／2025年") !== -1; }), "zero is not missing");

var blankYear = ESG.emptyState(chapters);
blankYear.reportYear = "";
blankYear.topics = filled.topics;
var blankYearDraft = ESG.buildDraft(chapters, blankYear);
assert(blankYearDraft.text.indexOf("報告年度｜報告年度-1｜報告年度-2") !== -1, "blank year headings");
assert(blankYearDraft.text.indexOf("2024年") === -1, "does not invent 2024");

var blankUnits = ESG.buildDraft(chapters, ESG.emptyState(chapters));
assert(blankUnits.text.indexOf("本公司選用之基準年為待補年") === -1, "blank base year does not keep 年");
assert(blankUnits.html.indexOf("本公司選用之基準年為待補年") === -1, "html blank base year does not keep 年");
assert(blankUnits.text.indexOf("本公司選用之基準年為待補。") !== -1, "blank base year shows 待補");
assert(blankUnits.html.indexOf("本公司選用之基準年為<span class=\"gap\">待補</span>。") !== -1, "html blank base year shows 待補");
assert(blankUnits.text.indexOf("待補成立於待補年") === -1, "blank founded year does not keep 年");
assert(blankUnits.text.indexOf("待補成立於待補，") !== -1, "blank founded year shows 待補");
assert(blankUnits.text.indexOf("為待補年待補月待補日") === -1, "blank report dates do not keep 年月日");
assert(blankUnits.text.indexOf("為待補至待補，") !== -1, "blank report dates show 待補");
assert(blankUnits.html.indexOf("為<span class=\"gap\">待補</span>至<span class=\"gap\">待補</span>，") !== -1, "html blank report dates show 待補");
assert(blankUnits.text.indexOf("節能專案自待補年開始導入，節約量之基準年為待補年") === -1, "blank energy years do not keep 年");
assert(blankUnits.text.indexOf("節能專案自待補開始導入，節約量之基準年為待補。") !== -1, "blank energy years show 待補");
assert(!/待補年(?!度|底|報)/.test(blankUnits.text), "blank draft has no 待補年 unit");
assert(blankUnits.html.indexOf(">待補年") === -1 && blankUnits.html.indexOf("待補年。") === -1, "blank html has no 待補年 unit");
assert(!/待補月(?!份)/.test(blankUnits.text), "blank draft has no 待補月 unit");
assert(!/待補日(?!期)/.test(blankUnits.text), "blank draft has no 待補日 unit");
assert(blankUnits.text.indexOf("待補年報") !== -1, "blank year keeps 年報 wording");
assert(blankUnits.text.indexOf("截至待補年底止") !== -1, "blank year keeps 年底 wording");

var typedYear = ESG.emptyState(chapters);
typedYear.values.c602a_baseYear = "2020年";
typedYear.values.c102_year = "1998年";
typedYear.values.c603a_start = "2018年";
typedYear.values.c603a_base = "2019年";
typedYear.values.c103b_fromY = "2025年";
typedYear.values.c103b_fromM = "1月";
typedYear.values.c103b_fromD = "1日";
typedYear.values.c103b_toY = "2025年";
typedYear.values.c103b_toM = "12月";
typedYear.values.c103b_toD = "31日";
var typedYearDraft = ESG.buildDraft(chapters, typedYear);
assert(typedYearDraft.text.indexOf("本公司選用之基準年為2020年。") !== -1, "typed 2020年 keeps one 年");
assert(typedYearDraft.text.indexOf("2020年年") === -1, "typed 2020年 is not doubled");
assert(typedYearDraft.html.indexOf("2020年年") === -1, "html typed 2020年 is not doubled");
assert(typedYearDraft.text.indexOf("成立於1998年，") !== -1, "typed founded year keeps one 年");
assert(typedYearDraft.text.indexOf("1998年年") === -1, "typed founded year is not doubled");
assert(typedYearDraft.text.indexOf("節能專案自2018年開始導入，節約量之基準年為2019年。") !== -1, "typed energy years keep one 年");
assert(typedYearDraft.text.indexOf("2018年年") === -1 && typedYearDraft.text.indexOf("2019年年") === -1, "typed energy years are not doubled");
assert(typedYearDraft.text.indexOf("為2025年1月1日至2025年12月31日，") !== -1, "typed dates keep one unit each");
assert(typedYearDraft.text.indexOf("年年") === -1 && typedYearDraft.text.indexOf("月月") === -1 && typedYearDraft.text.indexOf("日日") === -1, "typed date units are not doubled");
assert(typedYear.values.c602a_baseYear === "2020年", "typed year value is unchanged");

var plainYear = ESG.emptyState(chapters);
plainYear.values.c602a_baseYear = "2020";
var plainYearDraft = ESG.buildDraft(chapters, plainYear);
assert(plainYearDraft.text.indexOf("本公司選用之基準年為2020年。") !== -1, "plain 2020 still gets 年");
assert(plainYearDraft.html.indexOf("本公司選用之基準年為2020年。") !== -1, "html plain 2020 still gets 年");

var oddYear = ESG.emptyState(chapters);
oddYear.reportYear = "二○二五";
oddYear.topics = filled.topics;
var oddDraft = ESG.buildDraft(chapters, oddYear);
assert(oddDraft.text.indexOf("2024年") === -1, "does not convert non-arabic year");

filled.companyName = "<img src=x onerror=alert(1)>";
var escaped = ESG.buildDraft(chapters, filled);
assert(escaped.html.indexOf("<img") === -1, "escapes html");
assert(escaped.html.indexOf("&lt;img") !== -1, "escaped text present");

var bom = ESG.withBom("缺漏清單");
assert(bom.charCodeAt(0) === 0xFEFF, "bom");
assert(bom.indexOf("缺漏清單") === 1, "bom then text");

var backup = ESG.serializeBackup(filled);
var restored = ESG.normalizeState(ESG.parseBackup("\uFEFF" + backup), chapters);
assert(restored.companyName === filled.companyName, "roundtrip company");
assert(restored.tables.t602_ghg.scope1.y0 === "0", "roundtrip cell");
var threw = false;
try { ESG.parseBackup("{}"); } catch (error) { threw = true; }
assert(threw, "rejects foreign json");

var base = ESG.fileBase({ companyName: "公司:名", reportYear: "2025" }, chapters);
assert(base.indexOf(":") === -1, "filename strips colon " + base);
assert(base.indexOf("永續報告書") !== -1, "filename has report title");
var blankBase = ESG.fileBase({ companyName: "", reportYear: "" }, chapters);
assert(blankBase.split("永續報告書").length === 2, "blank filename does not repeat 永續報告書 " + blankBase);
assert((base + "草稿.html").split("永續報告書").length === 2, "html export name does not repeat 永續報告書");

["js/app.js", "js/report.js", "js/chapters.js", "js/chapters/ch1.js", "js/chapters/ch2.js", "js/chapters/ch3.js", "js/chapters/ch4.js", "js/chapters/ch5.js", "js/chapters/ch6.js", "js/chapters/ch7.js", "js/outline.js", "js/office.js", "js/pdftext.js", "js/scan.js", "index.html", "css/app.css"].forEach(function (file) {
  var source = fs.readFileSync(path.join(root, file), "utf8");
  assert(source.indexOf("ABC") === -1, file + " mentions ABC");
  assert(!/\bfetch\s*\(/.test(source), file + " fetches");
  assert(source.indexOf("http://") === -1 && source.indexOf("https://") === -1, file + " has a url");
  assert(source.indexOf("cdn") === -1, file + " mentions cdn");
});

assert(fs.readFileSync(path.join(root, "js/report.js"), "utf8").indexOf("parseFloat") === -1, "no parseFloat");

var none = ESG.emptyState(chapters);
Object.keys(none.topics).forEach(function (id) { none.topics[id] = false; });
none.companyName = "測試公司";
none.reportYear = "2025";
var noneMissing = ESG.buildMissing(chapters, none);
assert(noneMissing.items.length === 0, "no topic means no section gaps");
assert(noneMissing.text.indexOf(ESG.REMINDER) !== -1, "reminder when complete");

var ods = ESG.emptyState(chapters);
ods.topics = { s601: false, s602: true, s603: false, s604: false, s605: false, s606: false };
ods.values.c602_ods = "無排放";
var odsDraft = ESG.buildDraft(chapters, ods);
assert(odsDraft.text.indexOf("並無排放臭氧層破壞物質") !== -1, "no-ods template");
var odsMissing = ESG.buildMissing(chapters, ods);
assert(!odsMissing.items.some(function (item) { return item.text.indexOf("ODS 排放說明") !== -1; }), "detail not required when none");
ods.values.c602_ods = "有排放";
var odsOn = ESG.buildMissing(chapters, ods);
assert(odsOn.items.some(function (item) { return item.text.indexOf("ODS 排放說明") !== -1; }), "detail required when emitting");
assert(ESG.buildDraft(chapters, ods).text.indexOf("並無排放臭氧層破壞物質") === -1, "does not claim zero when emitting");

var extra = ESG.emptyState(chapters);
extra.topics = { s601: false, s602: false, s603: true, s604: false, s605: false, s606: false };
extra.extras.t603_use = [{ name: "", cells: {} }, { name: "蒸氣", cells: { y0: "" } }];
var extraDraft = ESG.buildDraft(chapters, extra);
assert(extraDraft.text.indexOf("蒸氣") !== -1, "named extra row exported");
assert(extraDraft.text.split("蒸氣").length === 2, "empty extra row ignored");
assert(ESG.buildMissing(chapters, extra).items.some(function (item) { return item.text.indexOf("蒸氣") !== -1; }), "blank extra number is missing");

var site = ESG.emptyState(chapters);
site.topics = { s601: false, s602: false, s603: false, s604: false, s605: false, s606: true };
site.repeaters.r606_sites = [{ place: "自有廠", area: "", activity: "製造" }];
var siteMissing = ESG.buildMissing(chapters, site);
assert(siteMissing.items.some(function (item) { return item.text.indexOf("面積") !== -1; }), "site area required once started");
assert(ESG.buildDraft(chapters, site).text.indexOf("待補") !== -1, "blank hectares are 待補");

var outline = context.ESG_OUTLINE;
var outlineCodes = outline.entries.map(function (entry) { return entry.code + ":" + entry.row; }).join(",");
assert(outline.entries.length === 91, "outline covers rows 6 to 96");
assert(outline.entries[0].code === "1" && outline.entries[0].row === 6, "outline starts at chapter 1");
assert(outline.entries[outline.entries.length - 1].code === "7.06" && outline.entries[outline.entries.length - 1].row === 96, "outline ends at 7.06");
assert(outlineCodes.indexOf("6:73,6.01:74,6.02:75,6.02.1:76,6.02.2:77,6.03:78,6.03.1:79,6.03.2:80,6.04:81,6.04.1:82,6.04.2:83,6.05:84,6.05.1:85,6.05.2:86,6.06:87,6.06.1:88,6.06.2:89") !== -1, "chapter 6 outline rows kept");
assert(outline.entries.some(function (entry) { return entry.code === "1.01" && entry.tip; }), "chapter 1 tip");
assert(outline.evaluations.length === 72, "evaluation details loaded");
assert(outline.evaluations.some(function (item) { return item.code === "G-35"; }), "G-35 detail");
var climate = outline.entries.filter(function (entry) { return entry.code === "6.01"; })[0];
assert(climate.gri === "102-1、102-2、102-3", "6.01 gri");
assert(climate.esg === "E-11、E-12", "6.01 esg");
assert(climate.crossRef && climate.crossRef.code === "7.02" && climate.crossRef.esg === "E-11", "7.02 cross ref");
assert(climate.crossRef.note.indexOf(ESG.REMINDER) !== -1, "cross ref keeps reminder");
assert(outline.evaluations.some(function (item) { return item.code === "E-11" && item.row === 16 && item.chapters.indexOf("7.02") !== -1; }), "E-11 detail");
assert(JSON.stringify(outline).indexOf("88888") === -1, "outline has no sample number");

function readSample(name) {
  return new Uint8Array(fs.readFileSync(path.join(root, "samples", name)));
}

var companyFile = context.ESGOffice.readOffice("青田實業_環境資料.xlsx", readSample("青田實業_環境資料.xlsx"));
var wordFile = context.ESGOffice.readOffice("青田實業_環境說明.docx", readSample("青田實業_環境說明.docx"));
var templateFile = context.ESGOffice.readOffice("章節對照範本_請勿當公司資料.xlsx", readSample("章節對照範本_請勿當公司資料.xlsx"));
assert(!companyFile.error && companyFile.facts.length > 0, "sample xlsx parsed");
assert(templateFile.template && templateFile.facts.length === 0, "mapping workbook is not company data");
assert(wordFile.facts.some(function (fact) { return fact.locator.indexOf("第 2 頁") !== -1 && fact.locator.indexOf("第 2 行") !== -1; }), "docx page and line when marked");
assert(wordFile.facts.some(function (fact) { return fact.text.indexOf("選定基準年") === 0 && fact.locator.indexOf("行號無法從檔案判定") !== -1; }), "docx line not invented");

var plainXml = "<?xml version=\"1.0\"?><w:document xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\"><w:body><w:p><w:r><w:t>公司名稱：無頁碼公司</w:t></w:r></w:p></w:body></w:document>";
var plainDoc = context.ESGOffice.readOffice("無頁碼.docx", context.fflate.zipSync({ "word/document.xml": context.fflate.strToU8(plainXml) }));
assert(plainDoc.facts.length === 1 && plainDoc.facts[0].locator.indexOf("頁碼無法從檔案判定") !== -1, "docx without page marks " + (plainDoc.facts[0] && plainDoc.facts[0].locator));

var letterDoc = {
  file: "本期資料.docx",
  kind: "docx",
  facts: [
    { role: "line", text: "經營者的話：本期核定致詞稿。", locator: "本期資料.docx／第 1 段", file: "本期資料.docx" },
    { role: "line", text: "總營收：8800", locator: "本期資料.docx／第 2 段", file: "本期資料.docx" },
    { role: "line", text: "全體員工總人數：120", locator: "本期資料.docx／第 3 段", file: "本期資料.docx" },
    { role: "line", text: "索引表所稱公司簡稱：測試簡稱", locator: "本期資料.docx／第 4 段", file: "本期資料.docx" }
  ]
};
var chapterScan = context.ESGScan.apply(chapters, outline, ESG.emptyState(chapters), [letterDoc]);
assert(chapterScan.state.values.c101_letter === "本期核定致詞稿。", "scan fills chapter 1");
assert(chapterScan.state.values.c401_rev === "8800", "scan fills chapter 4");
assert(chapterScan.state.values.c501b_n === "120", "scan fills chapter 5");
assert(chapterScan.state.values.c701_short === "測試簡稱", "scan fills chapter 7");
assert(ESG.buildDraft(chapters, chapterScan.state).text.indexOf("本期核定致詞稿。") !== -1, "scanned chapter 1 appears in draft");

var onlyCh1 = ESG.emptyState(chapters);
Object.keys(onlyCh1.topics).forEach(function (id) { onlyCh1.topics[id] = id === "s101"; });
onlyCh1.values.c101_letter = "自行填寫的致詞。";
var onlyCh1Draft = ESG.buildDraft(chapters, onlyCh1);
assert(onlyCh1Draft.text.indexOf("自行填寫的致詞。") !== -1, "filled chapter 1 exports");
assert(onlyCh1Draft.text.indexOf("6.02") === -1, "unchecked later chapters omitted");
assert(ESG.buildMissing(chapters, onlyCh1).text.indexOf("經營者的話") === -1, "filled chapter 1 not missing");

var scanned = context.ESGScan.apply(chapters, outline, ESG.emptyState(chapters), [templateFile, companyFile, wordFile]);
assert(scanned.state.companyName === "青田實業股份有限公司", "scanned company");
assert(scanned.state.reportYear === "2025", "scanned year");
assert(scanned.state.values.c602a_baseYear === "2019", "scanned base year");
assert(scanned.state.tables.t602_ghg.scope1.y0 === "321", "scanned scope 1");
assert(scanned.state.scan.filled.some(function (item) {
  var text = typeof item === "string" ? item : item.text;
  return text.indexOf("範疇一") !== -1 && text.indexOf("2025年") !== -1;
}), "scan filled label uses year heading");
assert(!scanned.state.scan.filled.some(function (item) {
  var text = typeof item === "string" ? item : item.text;
  return text.indexOf("／y0") !== -1;
}), "scan filled label hides y0");
assert(scanned.state.tables.t602_ghg.scope1["y-1"] === "300", "scanned prior scope 1");
assert(scanned.state.tables.t602_ghg.scope2.y0 === "654", "scanned scope 2");
assert(!scanned.state.tables.t602_ghg.total, "total not invented");
assert(scanned.state.tables.t602_ghg.intensity.y0 === "1.5", "intensity copied");
assert(JSON.stringify(scanned.state).indexOf("88888") === -1, "template number ignored");
assert(scanned.state.values.c602a_baseReason === "因為2019年完成盤查邊界。", "docx reason");
assert(scanned.state.values.c602a_strategy === "更換鍋爐與照明，並改用再生電力。", "docx strategy from heading");
assert(scanned.state.values.c603a_owner === "工安室", "docx owner across a line break");
var scopeSource = scanned.state.sources.tables.t602_ghg.scope1.y0;
assert(scopeSource.locator.indexOf("工作表「溫室氣體」") !== -1 && scopeSource.locator.indexOf("儲存格 B2") !== -1, "excel locator " + scopeSource.locator);
assert(scanned.state.sources.values.c603a_owner.locator.indexOf("第 2 頁") !== -1, "word page locator");
var scanDraft = ESG.buildDraft(chapters, scanned.state);
assert(scanDraft.text.indexOf("〔出處：") !== -1 && scanDraft.text.indexOf("儲存格 B2") !== -1, "draft cites excel");
assert(scanDraft.text.indexOf("975") === -1 && scanDraft.text.indexOf("621") === -1, "does not add scanned numbers");
assert(scanDraft.text.indexOf("總排放量（tCO2e）｜待補｜待補｜待補") !== -1, "blank total still 待補");
var scanMissing = ESG.buildMissing(chapters, scanned.state);
assert(scanMissing.text.indexOf(ESG.REMINDER) !== -1, "reminder after scan");
assert(scanMissing.text.indexOf(ESG.APPENDIX_NOTE) !== -1, "7.02 note");
assert(scanMissing.text.indexOf("範疇三") !== -1, "blank scope 3 still missing");
assert(!scanMissing.items.some(function (item) { return item.text.indexOf("範疇一（tCO2e）／2025年") !== -1; }), "filled scope not missing");
assert(scanMissing.text.indexOf("建議佐證") !== -1, "evidence checklist in missing list");

var conflict = {
  file: "另一份.xlsx",
  kind: "xlsx",
  facts: [{
    role: "cell",
    text: "999",
    rowLabel: "範疇一",
    colLabel: "2025年",
    context: "溫室氣體",
    locator: "另一份.xlsx／工作表「溫室氣體」／儲存格 B9（欄名：2025年；列名：範疇一）",
    file: "另一份.xlsx"
  }]
};
var conflicted = context.ESGScan.apply(chapters, outline, ESG.emptyState(chapters), [companyFile, conflict]);
assert(!conflicted.state.tables.t602_ghg || !conflicted.state.tables.t602_ghg.scope1 || !conflicted.state.tables.t602_ghg.scope1.y0, "conflict leaves scope 1 blank");
assert(conflicted.state.scan.conflicts.length > 0, "conflict noted");

ESG.touchSource(scanned.state, "c:t602_ghg:scope1:y0", "111");
scanned.state.tables.t602_ghg.scope1.y0 = "111";
var edited = ESG.buildDraft(chapters, scanned.state);
assert(edited.text.indexOf("填寫人已修改") !== -1, "edited source marked");
assert(edited.text.indexOf("111") !== -1, "edited value kept");
ESG.clearSource(scanned.state, "c:t602_ghg:scope1:y0");
assert(!ESG.readSource(scanned.state, "c:t602_ghg:scope1:y0"), "source cleared");
assert(scanned.state.tables.t602_ghg.scope1.y0 === "111", "value remains after clearing source");

var again = context.ESGScan.apply(chapters, outline, scanned.state, [companyFile]);
assert(again.state.tables.t602_ghg.scope1.y0 === "111", "rescan does not overwrite an edited value");

var pdfjsLib = require(path.join(root, "vendor/pdf.min.js"));
pdfjsLib.GlobalWorkerOptions.workerSrc = path.join(root, "vendor/pdf.worker.min.js");
context.pdfjsLib = pdfjsLib;
context.ESGPdf.readPdf("青田實業_基準年.pdf", readSample("青田實業_基準年.pdf")).then(function (pdf) {
  assert(!pdf.error && pdf.facts.some(function (fact) {
    return fact.text.indexOf("基準年：2019") !== -1 && fact.locator.indexOf("第 1 頁第 1 行") !== -1;
  }), "pdf page and line " + (pdf.error || JSON.stringify((pdf.facts || []).map(function (fact) { return fact.text + " " + fact.locator; }))));
  var pdfState = context.ESGScan.apply(chapters, outline, ESG.emptyState(chapters), [pdf]);
  assert(pdfState.state.values.c602a_baseYear === "2019", "pdf fills base year " + pdfState.state.values.c602a_baseYear);
  assert(pdfState.state.values.c604a_tool === "Aqueduct", "pdf fills water tool");
  assert(pdfState.state.sources.values.c602a_baseYear.locator.indexOf(".pdf／第 1 頁第 1 行") !== -1, "pdf locator");
  console.log(passed + " passed, " + failed + " failed");
  if (failed) process.exit(1);
}).catch(function (error) {
  console.error(error);
  process.exit(1);
});
