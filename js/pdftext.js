/* 在瀏覽器裡讀 PDF 文字。只使用同一資料夾裡的 pdf.js，不連外網。
   讀不到文字（例如掃描圖）就不會猜欄位。頁碼是 PDF 的頁，行是該頁抽出來的文字行。 */
(function (root) {
  "use strict";

  function workerSrc() {
    if (typeof document !== "undefined") {
      var scripts = document.getElementsByTagName("script");
      var i;
      for (i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute("src") || "";
        if (src.indexOf("pdf.min.js") !== -1) return src.replace("pdf.min.js", "pdf.worker.min.js");
      }
      return "vendor/pdf.worker.min.js";
    }
    var current = root.pdfjsLib && root.pdfjsLib.GlobalWorkerOptions && root.pdfjsLib.GlobalWorkerOptions.workerSrc;
    return current || "vendor/pdf.worker.min.js";
  }

  function linesOnPage(items) {
    var rows = [];
    items.forEach(function (item) {
      if (!item || !item.str || !String(item.str).trim()) return;
      var x = item.transform ? item.transform[4] : 0;
      var y = item.transform ? item.transform[5] : 0;
      var row = null;
      var i;
      for (i = 0; i < rows.length; i++) {
        if (Math.abs(rows[i].y - y) <= 2) {
          row = rows[i];
          break;
        }
      }
      if (!row) {
        row = { y: y, items: [] };
        rows.push(row);
      }
      row.items.push({ x: x, str: item.str, width: item.width || 0 });
    });
    rows.sort(function (a, b) { return b.y - a.y; });
    return rows.map(function (row) {
      row.items.sort(function (a, b) { return a.x - b.x; });
      var text = "";
      var end = null;
      row.items.forEach(function (item) {
        if (end != null && item.x > end + 6) text += "\t";
        text += item.str;
        end = item.x + item.width;
      });
      return text.replace(/[ \t]+$/g, "").trim();
    }).filter(Boolean);
  }

  function readPdf(filename, bytes) {
    var lib = root.pdfjsLib;
    if (!lib || !lib.getDocument) {
      return Promise.resolve({ file: filename, kind: "pdf", facts: [], error: "PDF 讀取程式沒有載入。請確認 vendor/pdf.min.js 和 index.html 放在一起。" });
    }
    if (bytes && bytes.length > 20 * 1024 * 1024) {
      return Promise.resolve({ file: filename, kind: "pdf", facts: [], error: "檔案超過 20MB，已略過。" });
    }
    if (lib.GlobalWorkerOptions) lib.GlobalWorkerOptions.workerSrc = workerSrc();
    var task;
    try {
      task = lib.getDocument({
        data: bytes,
        isEvalSupported: false,
        disableFontFace: true,
        useSystemFonts: false,
        disableAutoFetch: true,
        disableStream: true,
        verbosity: 0
      });
    } catch (error) {
      return Promise.resolve({ file: filename, kind: "pdf", facts: [], error: "這份 PDF 讀不到。" });
    }
    return task.promise.then(function (doc) {
      var facts = [];
      var chain = Promise.resolve();
      var pageNo;
      for (pageNo = 1; pageNo <= doc.numPages; pageNo++) {
        (function (pageNumber) {
          chain = chain.then(function () {
            return doc.getPage(pageNumber).then(function (page) {
              return page.getTextContent().then(function (content) {
                var lines = linesOnPage(content.items || []);
                var header = null;
                lines.forEach(function (text, index) {
                  var lineNo = index + 1;
                  var locator = filename + "／第 " + pageNumber + " 頁第 " + lineNo + " 行";
                  var cells = text.split("\t").map(function (part) { return part.trim(); }).filter(Boolean);
                  var years = cells.length >= 2 && cells.slice(1).every(function (cell) {
                    return /^\d{3,4}\s*年?$/.test(cell);
                  });
                  if (years) {
                    header = cells;
                    return;
                  }
                  if (header && cells.length === header.length) {
                    var c;
                    for (c = 1; c < cells.length; c++) {
                      facts.push({
                        file: filename,
                        kind: "pdf",
                        role: "cell",
                        text: cells[c],
                        rowLabel: cells[0],
                        colLabel: header[c],
                        context: filename,
                        locator: locator
                      });
                    }
                    return;
                  }
                  facts.push({
                    file: filename,
                    kind: "pdf",
                    role: "line",
                    text: text,
                    context: filename,
                    locator: locator,
                    page: pageNumber,
                    line: lineNo
                  });
                });
              });
            });
          });
        })(pageNo);
      }
      return chain.then(function () {
        var note = facts.length ? "" : "這份 PDF 讀不到可複製的文字（可能是掃描圖），沒有帶入任何欄位。";
        return { file: filename, kind: "pdf", facts: facts, note: note, template: false };
      });
    }).catch(function (error) {
      var message = error && error.message ? error.message : "無法解析";
      if (/password/i.test(message)) message = "這份 PDF 有密碼，沒有讀取。";
      return { file: filename, kind: "pdf", facts: [], error: "這份 PDF 讀不到：" + message };
    });
  }

  root.ESGPdf = { readPdf: readPdf };
})(typeof window !== "undefined" ? window : globalThis);
