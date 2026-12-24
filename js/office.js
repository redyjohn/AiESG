/* 在瀏覽器裡讀 .docx 與 .xlsx。檔案只在這台電腦解開，不會上傳。
   頁碼只在 Word 檔裡真的有分頁標記時才寫；沒有就不編頁。
   行號只在檔案裡有手動斷行時才寫。Excel 用工作表名稱和儲存格位址。 */
(function (root) {
  "use strict";

  var MAX_FILE = 20 * 1024 * 1024;
  var MAX_UNPACKED = 40 * 1024 * 1024;

  function decodeXml(text) {
    return String(text).replace(/&(#x?[0-9a-fA-F]+|[A-Za-z]+);/g, function (_, ent) {
      if (ent.charAt(0) === "#") {
        var hex = ent.charAt(1) === "x" || ent.charAt(1) === "X";
        var cp = parseInt(hex ? ent.slice(2) : ent.slice(1), hex ? 16 : 10);
        if (!cp || cp < 0 || cp > 0x10FFFF) return "";
        return String.fromCodePoint(cp);
      }
      if (ent === "amp") return "&";
      if (ent === "lt") return "<";
      if (ent === "gt") return ">";
      if (ent === "quot") return "\"";
      if (ent === "apos") return "'";
      return "";
    });
  }

  function parseXml(xml) {
    var s = String(xml).replace(/^\uFEFF/, "");
    var i = 0;
    function skipMisc() {
      while (i < s.length) {
        if (s.slice(i, i + 2) === "<?") {
          var q = s.indexOf("?>", i);
          i = q < 0 ? s.length : q + 2;
        } else if (s.slice(i, i + 4) === "<!--") {
          var c = s.indexOf("-->", i);
          i = c < 0 ? s.length : c + 3;
        } else if (s.slice(i, i + 2) === "<!") {
          var g = s.indexOf(">", i);
          i = g < 0 ? s.length : g + 1;
        } else if (s[i] === " " || s[i] === "\n" || s[i] === "\r" || s[i] === "\t") {
          i += 1;
        } else {
          break;
        }
      }
    }
    function readName() {
      var start = i;
      while (i < s.length && s[i] !== ">" && s[i] !== "/" && s[i] !== " " && s[i] !== "\n" && s[i] !== "\r" && s[i] !== "\t" && s[i] !== "=") i += 1;
      return s.slice(start, i);
    }
    function readAttrs() {
      var attrs = {};
      while (i < s.length) {
        while (s[i] === " " || s[i] === "\n" || s[i] === "\r" || s[i] === "\t") i += 1;
        if (s[i] === ">" || s[i] === "/" || s[i] === "?") break;
        var name = readName();
        while (s[i] === " " || s[i] === "\n" || s[i] === "\r" || s[i] === "\t") i += 1;
        if (s[i] !== "=") continue;
        i += 1;
        while (s[i] === " " || s[i] === "\n" || s[i] === "\r" || s[i] === "\t") i += 1;
        var quote = s[i];
        if (quote !== "\"" && quote !== "'") continue;
        i += 1;
        var vStart = i;
        while (i < s.length && s[i] !== quote) i += 1;
        attrs[localName(name)] = decodeXml(s.slice(vStart, i));
        if (s[i] === quote) i += 1;
      }
      return attrs;
    }
    function localName(name) {
      var cut = name.indexOf(":");
      return cut === -1 ? name : name.slice(cut + 1);
    }
    function element() {
      if (s[i] !== "<") return null;
      i += 1;
      if (s[i] === "/") return null;
      var name = localName(readName());
      var attrs = readAttrs();
      var selfClose = false;
      if (s[i] === "/") {
        selfClose = true;
        i += 1;
      }
      if (s[i] === ">") i += 1;
      var node = { name: name, attrs: attrs, children: [] };
      if (selfClose) return node;
      while (i < s.length) {
        if (s[i] === "<" && s[i + 1] === "/") {
          i += 2;
          while (i < s.length && s[i] !== ">") i += 1;
          if (s[i] === ">") i += 1;
          break;
        }
        if (s[i] === "<") {
          if (s.slice(i, i + 4) === "<!--" || s.slice(i, i + 2) === "<?" || s.slice(i, i + 2) === "<!") {
            skipMisc();
            continue;
          }
          var child = element();
          if (child) node.children.push(child);
        } else {
          var tStart = i;
          while (i < s.length && s[i] !== "<") i += 1;
          var text = decodeXml(s.slice(tStart, i));
          if (text) node.children.push({ name: "#text", text: text });
        }
      }
      return node;
    }
    skipMisc();
    return element();
  }

  function childrenNamed(node, name) {
    if (!node || !node.children) return [];
    return node.children.filter(function (child) { return child.name === name; });
  }

  function firstNamed(node, name) {
    var list = childrenNamed(node, name);
    return list.length ? list[0] : null;
  }

  function findAll(node, name, out) {
    out = out || [];
    if (!node) return out;
    if (node.name === name) out.push(node);
    (node.children || []).forEach(function (child) {
      if (child.name !== "#text") findAll(child, name, out);
    });
    return out;
  }

  function textOf(node) {
    if (!node) return "";
    if (node.name === "#text") return node.text || "";
    var parts = [];
    (node.children || []).forEach(function (child) { parts.push(textOf(child)); });
    return parts.join("");
  }

  function unzip(bytes) {
    if (!root.fflate || !root.fflate.unzipSync || !root.fflate.strFromU8) {
      throw new Error("解壓縮程式沒有載入。請確認 vendor/fflate.min.js 和 index.html 放在一起。");
    }
    var files = root.fflate.unzipSync(bytes);
    var total = 0;
    Object.keys(files).forEach(function (name) { total += files[name].length; });
    if (total > MAX_UNPACKED) throw new Error("解開後太大，已略過，避免佔用這台電腦的記憶體。");
    return files;
  }

  function fileText(files, name) {
    if (!files[name]) return "";
    return root.fflate.strFromU8(files[name]);
  }

  function colLetters(index) {
    var n = index;
    var out = "";
    while (n > 0) {
      var rem = (n - 1) % 26;
      out = String.fromCharCode(65 + rem) + out;
      n = Math.floor((n - 1) / 26);
    }
    return out;
  }

  function splitRef(ref) {
    var letters = "";
    var digits = "";
    var i;
    for (i = 0; i < ref.length; i++) {
      var ch = ref.charAt(i);
      if (ch >= "0" && ch <= "9") digits += ch;
      else if (ch !== "$") letters += ch.toUpperCase();
    }
    var col = 0;
    for (i = 0; i < letters.length; i++) col = col * 26 + (letters.charCodeAt(i) - 64);
    return { col: col, row: parseInt(digits, 10) || 0, letters: letters };
  }

  function readXlsx(filename, bytes) {
    var files = unzip(bytes);
    var workbook = parseXml(fileText(files, "xl/workbook.xml"));
    var rels = parseXml(fileText(files, "xl/_rels/workbook.xml.rels"));
    var relMap = {};
    findAll(rels, "Relationship").forEach(function (rel) {
      relMap[rel.attrs.Id] = rel.attrs.Target || "";
    });
    var sheets = childrenNamed(firstNamed(workbook, "sheets"), "sheet").map(function (sheet) {
      var id = sheet.attrs.id;
      var target = relMap[id] || "";
      if (target.charAt(0) !== "/") target = "xl/" + target.replace(/^\//, "");
      else target = target.replace(/^\//, "");
      return { name: sheet.attrs.name || "", path: target };
    });
    var names = sheets.map(function (sheet) { return sheet.name; });
    if (names.indexOf("章節對照") !== -1 && names.indexOf("評鑑明細") !== -1) {
      return {
        file: filename,
        kind: "xlsx",
        template: true,
        facts: [],
        note: "這份是章節對照範本（有「章節對照」和「評鑑明細」），不是公司資料，沒有帶入任何欄位。"
      };
    }
    var shared = [];
    var sharedRoot = parseXml(fileText(files, "xl/sharedStrings.xml"));
    findAll(sharedRoot, "si").forEach(function (si) {
      shared.push(findAll(si, "t").map(textOf).join(""));
    });
    var dateFmt = {};
    var percentFmt = {};
    var styles = parseXml(fileText(files, "xl/styles.xml"));
    var custom = {};
    findAll(styles, "numFmt").forEach(function (fmt) {
      custom[fmt.attrs.numFmtId] = fmt.attrs.formatCode || "";
    });
    [14, 15, 16, 17, 18, 19, 20, 21, 22, 45, 46, 47].forEach(function (id) { dateFmt[id] = true; });
    percentFmt[9] = true;
    percentFmt[10] = true;
    Object.keys(custom).forEach(function (id) {
      var code = String(custom[id] || "");
      var visible = code.replace(/\[[^\]]*\]/g, "");
      if (visible.indexOf("%") !== -1) percentFmt[id] = true;
      if (/[yYdDhHsS]/.test(visible) && visible.indexOf("#") === -1 && visible.indexOf("0") === -1) dateFmt[id] = true;
      if (/[yY]{2,}/.test(visible) || /[dD]{1,2}/.test(visible) && /[mM]{1,2}/.test(visible)) dateFmt[id] = true;
    });
    var xfDate = {};
    var xfPercent = {};
    var cellXfs = firstNamed(styles, "cellXfs");
    childrenNamed(cellXfs, "xf").forEach(function (xf, index) {
      var fmtId = xf.attrs.numFmtId || "";
      if (dateFmt[fmtId]) xfDate[index] = true;
      if (percentFmt[fmtId]) xfPercent[index] = true;
    });

    var facts = [];
    var skipped = [];
    sheets.forEach(function (sheet) {
      if (sheet.name === "章節對照" || sheet.name === "評鑑明細") return;
      var rootNode = parseXml(fileText(files, sheet.path));
      var rows = {};
      var maxRow = 0;
      var maxCol = 0;
      findAll(rootNode, "c").forEach(function (cell) {
        var ref = cell.attrs.r || "";
        if (!ref) return;
        var pos = splitRef(ref);
        if (!pos.row || !pos.col) return;
        var kind = cell.attrs.t || "n";
        var value = "";
        var skip = "";
        if (kind === "s") {
          var index = parseInt(textOf(firstNamed(cell, "v")), 10);
          value = shared[index] == null ? "" : shared[index];
        } else if (kind === "inlineStr") {
          value = findAll(cell, "t").map(textOf).join("");
        } else if (kind === "str") {
          value = textOf(firstNamed(cell, "v"));
        } else if (kind === "b") {
          value = "";
          skip = "是非值，不是報告書要的數字";
        } else {
          var style = parseInt(cell.attrs.s || "0", 10);
          value = textOf(firstNamed(cell, "v")).trim();
          if (xfDate[style]) {
            value = "";
            skip = "儲存格 " + ref + " 是日期格式，檔案裡只有日期序號，沒有換算成寫出來的日期";
          } else if (xfPercent[style]) {
            value = "";
            skip = "儲存格 " + ref + " 是百分比格式，檔案裡存的是小數，沒有改成畫面上的百分數";
          }
        }
        if (skip) skipped.push(sheet.name + " " + skip);
        if (!value || !String(value).trim()) return;
        if (!rows[pos.row]) rows[pos.row] = {};
        rows[pos.row][pos.col] = { text: String(value).trim(), ref: pos.letters + pos.row };
        if (pos.row > maxRow) maxRow = pos.row;
        if (pos.col > maxCol) maxCol = pos.col;
      });
      var matrix = [];
      var r;
      for (r = 1; r <= maxRow; r++) {
        var line = [];
        var c;
        for (c = 1; c <= maxCol; c++) line.push(rows[r] && rows[r][c] ? rows[r][c].text : "");
        matrix.push(line);
      }
      pushTableFacts(facts, {
        file: filename,
        kind: "xlsx",
        where: function (rowIndex, colIndex, rowLabel, colLabel) {
          var cell = rows[rowIndex] && rows[rowIndex][colIndex];
          var ref = cell && cell.ref ? cell.ref : colLetters(colIndex) + rowIndex;
          var bits = [filename + "／工作表「" + sheet.name + "」／儲存格 " + ref];
          var extra = [];
          if (colLabel) extra.push("欄名：" + colLabel);
          if (rowLabel) extra.push("列名：" + rowLabel);
          if (extra.length) bits.push("（" + extra.join("；") + "）");
          return bits.join("");
        },
        context: filename + " " + sheet.name,
        matrix: matrix
      });
    });
    return { file: filename, kind: "xlsx", facts: facts, skipped: skipped, template: false };
  }

  function isYearish(text) {
    var trimmed = String(text || "").trim();
    if (/^\d{3,4}\s*年?$/.test(trimmed)) return true;
    var compact = trimmed.replace(/\s+/g, "");
    return ["當年", "本期", "本年度", "報告年度", "前一年", "前兩年", "去年", "前年"].indexOf(compact) !== -1;
  }

  function isGenericHeader(text) {
    var compact = String(text || "").replace(/\s+/g, "");
    return ["內容", "數值", "數據", "說明", "結果", "填寫", "值", "資料"].indexOf(compact) !== -1;
  }

  function rowLooksLikeHeader(row) {
    var seen = false;
    for (var i = 1; i < row.length; i++) {
      var text = String(row[i] || "").trim();
      if (!text) continue;
      seen = true;
      if (isYearish(text) || isGenericHeader(text)) continue;
      if (/^[+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?$/.test(text.replace(/\s+/g, ""))) return false;
      if (text.length > 40) return false;
    }
    return seen;
  }

  function pushTableFacts(facts, spec) {
    var matrix = spec.matrix || [];
    if (!matrix.length) return;
    var width = 0;
    matrix.forEach(function (row) { if (row.length > width) width = row.length; });
    var header = null;
    var start = 0;
    var form = false;
    if (width <= 2) {
      var second = matrix[0][1] || "";
      if (rowLooksLikeHeader(matrix[0]) && (isYearish(second) || isGenericHeader(second) || String(matrix[0][0] || "").replace(/\s+/g, "") === "項目")) {
        header = matrix[0];
        start = 1;
      } else {
        form = true;
      }
    } else if (rowLooksLikeHeader(matrix[0])) {
      header = matrix[0];
      start = 1;
    }
    var r;
    for (r = start; r < matrix.length; r++) {
      var row = matrix[r];
      var label = String(row[0] || "").trim();
      if (form || (width <= 2 && !header)) {
        var value = String(row[1] || "").trim();
        if (!label || !value) continue;
        facts.push({
          file: spec.file,
          kind: spec.kind,
          role: "pair",
          text: value,
          rowLabel: label,
          colLabel: "",
          context: spec.context,
          locator: spec.where(r + 1, 2, label, "")
        });
        continue;
      }
      var c;
      for (c = 1; c < row.length; c++) {
        var cell = String(row[c] || "").trim();
        if (!cell) continue;
        var colLabel = header && header[c] ? String(header[c]).trim() : "";
        facts.push({
          file: spec.file,
          kind: spec.kind,
          role: "cell",
          text: cell,
          rowLabel: label,
          colLabel: colLabel,
          context: spec.context + (colLabel ? " " + colLabel : ""),
          locator: spec.where(r + 1, c + 1, label, colLabel)
        });
      }
    }
  }

  function readDocx(filename, bytes) {
    var files = unzip(bytes);
    var documentXml = fileText(files, "word/document.xml");
    var documentNode = parseXml(documentXml);
    var body = firstNamed(documentNode, "body");
    if (!body) return { file: filename, kind: "docx", facts: [], note: "這份 Word 沒有內文。" };
    var page = 1;
    var sawPage = documentXml.indexOf("lastRenderedPageBreak") !== -1 || /w:type="page"/.test(documentXml);
    var paragraphNo = 0;
    var lineOnPage = null;
    var heading = "";
    var expectFollow = false;
    var tableNo = 0;
    var facts = [];
    var previousShort = "";

    function pageNote() {
      if (!sawPage) return "頁碼無法從檔案判定";
      return "第 " + page + " 頁（頁碼來自檔案中的分頁標記）";
    }

    function lineNote(line) {
      if (!line) return "行號無法從檔案判定";
      return "第 " + line + " 行（檔案中的手動斷行）";
    }

    function markBreak(kind) {
      if (kind === "page") {
        sawPage = true;
        page += 1;
        lineOnPage = null;
        return;
      }
      if (lineOnPage == null) lineOnPage = 1;
      lineOnPage += 1;
    }

    function walkBlocks(node) {
      (node.children || []).forEach(function (child) {
        if (child.name === "p") readParagraph(child, null);
        else if (child.name === "tbl") readTable(child);
        else if (child.name === "sdt") walkBlocks(firstNamed(child, "sdtContent") || child);
      });
    }

    function paragraphPieces(p) {
      var pieces = [];
      var current = "";
      function pushText(value) { current += value; }
      function pushBreak(kind) {
        pieces.push(current);
        current = "";
        markBreak(kind);
      }
      function walk(node, deleted) {
        (node.children || []).forEach(function (child) {
          if (child.name === "#text") return;
          if (child.name === "del" || deleted) {
            walk(child, true);
            return;
          }
          if (child.name === "t") pushText(textOf(child));
          else if (child.name === "tab") pushText(" ");
          else if (child.name === "br" || child.name === "cr") {
            var type = child.attrs.type || "";
            pushBreak(type === "page" ? "page" : "line");
          } else if (child.name === "lastRenderedPageBreak") {
            pushBreak("page");
          } else {
            walk(child, false);
          }
        });
      }
      walk(p, false);
      pieces.push(current);
      return pieces;
    }

    function styleOf(p) {
      var pPr = firstNamed(p, "pPr");
      var pStyle = pPr ? firstNamed(pPr, "pStyle") : null;
      return pStyle && pStyle.attrs.val ? pStyle.attrs.val : "";
    }

    function readParagraph(p, tableMeta) {
      var style = styleOf(p);
      var pieces = paragraphPieces(p);
      var text = pieces.map(function (part) { return part.trim(); }).filter(Boolean).join("\n").trim();
      paragraphNo += 1;
      if (!text) return;
      var headingLike = /heading|title|標題/i.test(style) || (!tableMeta && text.length <= 40 && text.indexOf("：") === -1 && text.indexOf(":") === -1 && /Heading|標題/.test(style));
      if (!tableMeta && /Heading|標題|^[1-9]$/.test(style)) headingLike = true;
      var line = null;
      if (pieces.length > 1) {
        var nonempty = pieces.map(function (part) { return part.trim(); }).filter(Boolean);
        if (nonempty.length > 1) line = lineOnPage;
      }
      var locator = filename + "／" + pageNote() + "／" + lineNote(line) + "／段落 " + paragraphNo;
      if (headingLike && !tableMeta) {
        heading = text;
        expectFollow = true;
        facts.push({
          file: filename,
          kind: "docx",
          role: "heading",
          text: text,
          context: filename + " " + text,
          locator: locator
        });
        previousShort = text;
        return;
      }
      facts.push({
        file: filename,
        kind: "docx",
        role: tableMeta ? "cell" : "line",
        text: text,
        rowLabel: tableMeta ? tableMeta.rowLabel : "",
        colLabel: tableMeta ? tableMeta.colLabel : "",
        followsHeading: !tableMeta && expectFollow,
        headingText: heading,
        context: filename + " " + heading + " " + previousShort + (tableMeta ? " " + tableMeta.caption : ""),
        locator: tableMeta ? tableMeta.locator + "／" + pageNote() + "／段落 " + paragraphNo : locator,
        pageKnown: sawPage
      });
      if (!tableMeta) {
        expectFollow = false;
        if (text.length <= 40) previousShort = text;
      }
    }

    function readTable(tbl) {
      tableNo += 1;
      expectFollow = false;
      var caption = previousShort;
      var tablePage = page;
      var tableSaw = sawPage;
      var grid = [];
      childrenNamed(tbl, "tr").forEach(function (tr) {
        var row = [];
        childrenNamed(tr, "tc").forEach(function (tc) {
          var parts = [];
          childrenNamed(tc, "p").forEach(function (p) {
            var pieces = paragraphPieces(p);
            paragraphNo += 1;
            var text = pieces.map(function (part) { return part.trim(); }).filter(Boolean).join("\n").trim();
            if (text) parts.push(text);
          });
          row.push(parts.join("\n"));
        });
        grid.push(row);
      });
      pushTableFacts(facts, {
        file: filename,
        kind: "docx",
        context: filename + " " + heading + " " + caption,
        matrix: grid,
        where: function (rowIndex, colIndex, rowLabel, colLabel) {
          var bits = [filename + "／表格 " + tableNo + " 第 " + rowIndex + " 列第 " + colIndex + " 欄"];
          var extra = [];
          if (rowLabel) extra.push("列名：" + rowLabel);
          if (colLabel) extra.push("欄名：" + colLabel);
          extra.push(tableSaw ? "第 " + tablePage + " 頁（頁碼來自檔案中的分頁標記）" : "頁碼無法從檔案判定");
          extra.push("行號無法從表格儲存格判定");
          bits.push("（" + extra.join("；") + "）");
          return bits.join("");
        }
      });
    }

    walkBlocks(body);
    return { file: filename, kind: "docx", facts: facts, template: false, pageKnown: sawPage };
  }

  function readOffice(filename, bytes) {
    var name = String(filename || "");
    var lower = name.toLowerCase();
    if (bytes && bytes.length > MAX_FILE) {
      return { file: name, kind: "", facts: [], error: "檔案超過 20MB，已略過。" };
    }
    try {
      if (lower.endsWith(".docx")) return readDocx(name, bytes);
      if (lower.endsWith(".xlsx")) return readXlsx(name, bytes);
      if (lower.endsWith(".doc") || lower.endsWith(".xls")) {
        return { file: name, kind: "", facts: [], error: "不讀舊版 Word／Excel。請在 Office 另存為 .docx 或 .xlsx。" };
      }
      return { file: name, kind: "", facts: [], error: "只讀取 .docx、.xlsx 和 .pdf。" };
    } catch (error) {
      return { file: name, kind: "", facts: [], error: error.message || "這個檔案讀不起來。" };
    }
  }

  root.ESGOffice = {
    parseXml: parseXml,
    readOffice: readOffice
  };
})(typeof window !== "undefined" ? window : globalThis);
