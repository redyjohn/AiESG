"use strict";

var http = require("http");
var fs = require("fs");
var path = require("path");
var { spawn } = require("child_process");

var PORT = 9333;
var ROOT = path.resolve(__dirname, "..");
var PAGE = "file://" + path.join(ROOT, "index.html");
var PROFILE = "/tmp/chrome-esg-" + Date.now();
var ARTIFACTS = "/opt/cursor/artifacts";

function request(method, url) {
  return new Promise(function (resolve, reject) {
    var target = new URL(url);
    var req = http.request({
      method: method,
      hostname: target.hostname,
      port: target.port,
      path: target.pathname + target.search
    }, function (res) {
      var data = "";
      res.on("data", function (chunk) { data += chunk; });
      res.on("end", function () { resolve({ status: res.statusCode, body: data }); });
    });
    req.on("error", reject);
    req.end();
  });
}

function sleep(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

async function waitJson(url) {
  var last = "";
  for (var i = 0; i < 50; i++) {
    try {
      var res = await request("GET", url);
      if (res.status === 200) return JSON.parse(res.body);
      last = res.status + " " + res.body;
    } catch (error) {
      last = error.message;
    }
    await sleep(200);
  }
  throw new Error("chrome not ready: " + last);
}

function Cdp(ws) {
  this.ws = ws;
  this.next = 1;
  this.pending = new Map();
  this.events = [];
  var self = this;
  ws.addEventListener("message", function (event) {
    var message = JSON.parse(event.data);
    if (message.method) self.events.push(message);
    if (message.id && self.pending.has(message.id)) {
      var waiter = self.pending.get(message.id);
      self.pending.delete(message.id);
      if (message.error) waiter.reject(new Error(JSON.stringify(message.error)));
      else waiter.resolve(message.result);
    }
  });
}

Cdp.prototype.send = function (method, params) {
  var id = this.next++;
  var self = this;
  return new Promise(function (resolve, reject) {
    self.pending.set(id, { resolve: resolve, reject: reject });
    self.ws.send(JSON.stringify({ id: id, method: method, params: params || {} }));
  });
};

Cdp.prototype.eval = async function (expression) {
  var result = await this.send("Runtime.evaluate", {
    expression: expression,
    awaitPromise: true,
    returnByValue: true
  });
  if (result.exceptionDetails) {
    throw new Error(JSON.stringify(result.exceptionDetails));
  }
  return result.result ? result.result.value : undefined;
};

async function main() {
  fs.mkdirSync(ARTIFACTS, { recursive: true });
  fs.mkdirSync(PROFILE, { recursive: true });
  var chrome = spawn("google-chrome", [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--no-first-run",
    "--disable-extensions",
    "--disable-background-networking",
    "--window-size=1440,1000",
    "--force-device-scale-factor=1",
    "--remote-debugging-port=" + PORT,
    "--user-data-dir=" + PROFILE,
    "about:blank"
  ], { stdio: "ignore" });

  var failed = false;
  try {
    await waitJson("http://127.0.0.1:" + PORT + "/json/version");
    var opened = await request("PUT", "http://127.0.0.1:" + PORT + "/json/new?" + encodeURIComponent(PAGE));
    if (opened.status !== 200) {
      opened = await request("GET", "http://127.0.0.1:" + PORT + "/json/new?" + encodeURIComponent(PAGE));
    }
    if (opened.status !== 200) throw new Error("open tab failed " + opened.status + " " + opened.body);
    var tab = JSON.parse(opened.body);
    var ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise(function (resolve, reject) {
      ws.addEventListener("open", resolve);
      ws.addEventListener("error", reject);
    });
    var cdp = new Cdp(ws);
    await cdp.send("Page.enable");
    await cdp.send("Network.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("DOM.enable");
    await cdp.send("Page.navigate", { url: PAGE });
    await sleep(800);
    var ready = await cdp.eval("document.readyState + '|' + document.title");
    if (String(ready).indexOf("complete") !== 0 && String(ready).indexOf("interactive") !== 0) {
      await sleep(800);
    }

    var errors = await cdp.eval("(" + function () {
      return (async function () {
        var problems = [];
        function check(cond, message) { if (!cond) problems.push(message); }
        function setInput(el, value) {
          el.value = value;
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        }
        await new Promise(function (resolve) { setTimeout(resolve, 100); });
        check(document.documentElement.lang === "zh-Hant", "lang");
        check(document.body.innerText.indexOf("永續報告書撰寫") !== -1, "heading");
        check(document.body.innerText.indexOf("ABC") === -1, "page shows ABC");
        var chapter6 = document.querySelector('#chapterNav [data-chapter="6"]');
        if (chapter6) chapter6.click();
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        var expand = document.querySelector('[data-expand-topics="1"]');
        if (expand) expand.click();
        document.querySelectorAll("details.outline").forEach(function (box) { box.open = true; });
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        check(document.body.innerText.indexOf("政策與目標") !== -1, "policy group");
        check(document.body.innerText.indexOf("作法") !== -1, "practice group");
        check(document.body.innerText.indexOf("數據與成果") !== -1, "data group");
        check(document.body.innerText.indexOf("年報附表的氣候相關資訊，數字要和永續報告書一致。") !== -1, "on-screen reminder");
        check(document.body.innerText.indexOf("章節對照第 74 列") !== -1, "outline row 74");
        check(document.body.innerText.indexOf("GRI 揭露編號：102-1、102-2、102-3") !== -1, "6.01 gri");
        check(document.body.innerText.indexOf("7.02　附錄二、氣候相關資訊") !== -1, "7.02 cross ref");

        var settings = document.getElementById("reportSettings");
        if (settings) settings.open = true;
        setInput(document.getElementById("companyName"), "測試公司");
        setInput(document.getElementById("reportYear"), "2025");
        var off = document.getElementById("topic-s601");
        off.checked = false;
        off.dispatchEvent(new Event("change", { bubbles: true }));
        check(document.getElementById("sec-s601").hidden, "6.01 section hidden");

        var scope1 = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="scope1"][data-cell-col="y0"]');
        var scope2 = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="scope2"][data-cell-col="y0"]');
        var total = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="total"][data-cell-col="y0"]');
        var prior = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="scope1"][data-cell-col="y-1"]');
        check(!!scope1 && !!scope2 && !!total && !!prior, "ghg inputs exist");
        setInput(scope1, "2");
        setInput(scope2, "3");
        check(total.value === "", "total stays blank");
        check(prior.value === "", "prior year not copied");
        check(document.querySelector('[data-year-offset="0"]').textContent === "2025年", "header year");
        check(document.querySelector('[data-year-offset="-1"]').textContent === "2024年", "header prior year");

        document.querySelector('[data-set-all="0"]').click();
        document.getElementById("topic-s602").checked = true;
        document.getElementById("topic-s602").dispatchEvent(new Event("change", { bubbles: true }));
        await new Promise(function (resolve) { setTimeout(resolve, 80); });

        var previewMode = document.getElementById("modePreview");
        if (previewMode) previewMode.click();
        await new Promise(function (resolve) { setTimeout(resolve, 80); });
        var preview = document.getElementById("draftPreview");
        var text = preview.innerText;
        check(text.indexOf("測試公司") !== -1, "preview company");
        check(text.indexOf("6.02　溫室氣體管理") !== -1, "preview keeps ghg");
        check(text.indexOf("6.01　氣候變遷") === -1, "preview skips climate");
        check(text.indexOf("6.04　水資源管理") === -1, "preview skips water");
        check(text.indexOf("範疇一 2 tCO2e") !== -1, "preview scope 1");
        check(text.indexOf("範疇二 3 tCO2e") !== -1, "preview scope 2");
        check(text.indexOf("5 tCO2e") === -1, "preview does not sum");
        var totalRow = Array.prototype.slice.call(preview.querySelectorAll("tr")).find(function (row) {
          return row.innerText.indexOf("總排放量（tCO2e）") === 0;
        });
        check(!!totalRow && totalRow.innerText.indexOf("待補") !== -1, "total cell is 待補");
        check(!totalRow || totalRow.innerText.indexOf("5") === -1, "total row has no 5");
        var scopeRow = Array.prototype.slice.call(preview.querySelectorAll("tr")).find(function (row) {
          return row.innerText.indexOf("範疇一（tCO2e）") === 0;
        });
        check(!!scopeRow && scopeRow.innerText.indexOf("2") !== -1 && scopeRow.innerText.indexOf("待補") !== -1, "scope row keeps 2 and 待補");

        var missingText = document.getElementById("missingPreview").innerText;
        check(missingText.indexOf("年報附表的氣候相關資訊，數字要和永續報告書一致。") !== -1, "missing reminder");
        check(missingText.indexOf("6.01 氣候變遷") === -1, "missing skips 6.01");
        check(missingText.indexOf("總排放量") !== -1, "missing lists blank total");
        check(missingText.indexOf("範疇一（tCO2e）／2025年") === -1, "filled scope 1 not missing");

        var fillMode = document.getElementById("modeFill");
        if (fillMode) fillMode.click();
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        var ods = document.getElementById("f-c602_ods");
        ods.value = "有排放";
        ods.dispatchEvent(new Event("change", { bubbles: true }));
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        var detail = document.querySelector('[data-visible-field="c602_ods"]');
        check(detail && !detail.hidden, "ods detail shown");
        if (previewMode) previewMode.click();
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        check(document.getElementById("draftPreview").innerText.indexOf("並無排放臭氧層破壞物質") === -1, "does not claim no ods");
        if (fillMode) fillMode.click();
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        ods.value = "無排放";
        ods.dispatchEvent(new Event("change", { bubbles: true }));
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        check(detail.hidden, "ods detail hidden");
        if (previewMode) previewMode.click();
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        check(document.getElementById("draftPreview").innerText.indexOf("並無排放臭氧層破壞物質") !== -1, "no-ods sentence");
        if (fillMode) fillMode.click();
        await new Promise(function (resolve) { setTimeout(resolve, 50); });

        document.querySelector('button[data-add-extra="t603_use"]').click();
        await new Promise(function (resolve) { setTimeout(resolve, 50); });
        var again = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="scope1"][data-cell-col="y0"]');
        check(again && again.value === "2", "value kept after adding a row");

        var blobs = [];
        var original = URL.createObjectURL;
        URL.createObjectURL = function (blob) {
          blobs.push(blob);
          return original.call(URL, blob);
        };
        document.getElementById("exportMissing").click();
        document.getElementById("exportDraftTxt").click();
        document.getElementById("exportDraftHtml").click();
        document.getElementById("exportBackup").click();
        var files = [];
        var bytes = [];
        for (var i = 0; i < blobs.length; i++) {
          var raw = new Uint8Array(await blobs[i].arrayBuffer());
          bytes.push(raw);
          files.push(new TextDecoder("utf-8").decode(raw));
        }
        function hasBom(raw) {
          return raw.length >= 3 && raw[0] === 0xEF && raw[1] === 0xBB && raw[2] === 0xBF;
        }
        check(files.length === 4, "four downloads " + files.length);
        check(hasBom(bytes[0]), "missing bom");
        check(files[0].indexOf("年報附表的氣候相關資訊，數字要和永續報告書一致。") !== -1, "file reminder");
        check(files[0].indexOf("6.01 氣候變遷") === -1, "file skips unchecked");
        check(hasBom(bytes[1]), "draft txt bom");
        check(files[1].indexOf("範疇一 2 tCO2e") !== -1, "draft txt value");
        check(files[1].indexOf("總排放量（tCO2e）") !== -1 && files[1].indexOf("待補") !== -1, "draft txt gap");
        check(files[1].indexOf("5 tCO2e") === -1, "draft txt no sum");
        check(files[2].indexOf('charset="utf-8"') !== -1, "html charset");
        check(files[2].indexOf("範疇一") !== -1 && files[2].indexOf("待補") !== -1, "html draft");
        check(files[3].indexOf("測試公司") !== -1 && files[3].indexOf("ABC") === -1, "backup json");
        var resources = performance.getEntriesByType("resource").map(function (entry) { return entry.name; });
        check(resources.every(function (name) { return name.indexOf("http://") !== 0 && name.indexOf("https://") !== 0; }), "resources " + resources.join(" | "));
        var stored = localStorage.getItem("tw-esg-report-writer-v1");
        check(stored && stored.indexOf("測試公司") !== -1, "localStorage");
        window.confirm = function () { return true; };
        var backup = JSON.parse(files[3]);
        backup.state.companyName = "還原公司";
        var dt = new DataTransfer();
        dt.items.add(new File([JSON.stringify(backup)], "backup.json", { type: "application/json" }));
        var input = document.getElementById("importFile");
        input.files = dt.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
        await new Promise(function (resolve) { setTimeout(resolve, 300); });
        check(document.getElementById("companyName").value === "還原公司", "import restored " + document.getElementById("companyName").value);
        check(document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="scope1"][data-cell-col="y0"]').value === "2", "import kept scope");
        return problems;
      })();
    } + ")()");

    if (errors && errors.length) {
      console.error(errors.join("\n"));
      failed = true;
    } else {
      console.log("in-page checks passed");
    }

    await cdp.eval("document.getElementById('preview').scrollIntoView({block:'start'})");
    await sleep(200);
    var shot = await cdp.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(ARTIFACTS, "esg-writer-preview.png"), Buffer.from(shot.data, "base64"));
    await cdp.eval("window.scrollTo(0, 0)");
    await sleep(150);
    var top = await cdp.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(ARTIFACTS, "esg-writer-top.png"), Buffer.from(top.data, "base64"));

    await cdp.send("Page.reload", { ignoreCache: true });
    await sleep(900);
    var after = await cdp.eval("(" + function () {
      var problems = [];
      function check(cond, message) { if (!cond) problems.push(message); }
      var chapter6 = document.querySelector('#chapterNav [data-chapter="6"]');
      if (chapter6) chapter6.click();
      var expand = document.querySelector('[data-expand-topics="1"]');
      if (expand) expand.click();
      var company = document.getElementById("companyName");
      var year = document.getElementById("reportYear");
      var scope = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="scope1"][data-cell-col="y0"]');
      check(company && company.value === "還原公司", "reload company " + (company && company.value));
      check(year && year.value === "2025", "reload year");
      check(document.getElementById("topic-s601").checked === false, "reload topic off");
      check(document.getElementById("sec-s601").hidden, "reload section hidden");
      check(scope && scope.value === "2", "reload scope " + (scope && scope.value));
      var previewBtn = document.getElementById("modePreview");
      if (previewBtn) previewBtn.click();
      check(document.getElementById("draftPreview").innerText.indexOf("待補") !== -1, "reload preview gap");
      return problems;
    } + ")()");
    if (after && after.length) {
      console.error(after.join("\n"));
      failed = true;
    } else {
      console.log("reload checks passed");
    }

    await cdp.eval("window.confirm = function () { return true; }; document.getElementById('clearData').click();");
    await sleep(400);
    var documentNode = await cdp.send("DOM.getDocument", { depth: 1 });
    var scanNode = await cdp.send("DOM.querySelector", { nodeId: documentNode.root.nodeId, selector: "#scanFiles" });
    await cdp.send("DOM.setFileInputFiles", {
      nodeId: scanNode.nodeId,
      files: ["青田實業_環境資料.xlsx", "青田實業_環境說明.docx", "青田實業_基準年.pdf"].map(function (name) {
        return path.join(ROOT, "samples", name);
      })
    });
    await cdp.eval("document.querySelector('button[data-scan=\"1\"]').click()");
    var scannedValue = "";
    for (var attempt = 0; attempt < 40; attempt++) {
      await sleep(250);
      scannedValue = await cdp.eval("(document.querySelector('input[data-cell-table=\"t602_ghg\"][data-cell-row=\"scope1\"][data-cell-col=\"y0\"]') || {}).value || ''");
      if (scannedValue === "321") break;
    }
    var scanCheck = await cdp.eval("(" + function () {
      var problems = [];
      function check(cond, message) { if (!cond) problems.push(message); }
      var fillBtn = document.getElementById("modeFill");
      if (fillBtn) fillBtn.click();
      var chapter6 = document.querySelector('#chapterNav [data-chapter="6"]');
      if (chapter6) chapter6.click();
      var expand = document.querySelector('[data-expand-topics="1"]');
      if (expand) expand.click();
      var scope = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="scope1"][data-cell-col="y0"]');
      var total = document.querySelector('input[data-cell-table="t602_ghg"][data-cell-row="total"][data-cell-col="y0"]');
      var note = scope && scope.parentElement ? scope.parentElement.innerText : "";
      check(scope && scope.value === "321", "scanned scope " + (scope && scope.value));
      check(total && total.value === "", "scanned total stays blank");
      check(note.indexOf("工作表「溫室氣體」") !== -1 && note.indexOf("儲存格 B2") !== -1, "source beside field " + note);
      check(document.getElementById("companyName").value === "青田實業股份有限公司", "scanned company");
      check(document.getElementById("f-c602a_baseYear").value === "2019", "scanned base year");
      check(document.getElementById("f-c603a_owner").value === "工安室", "scanned owner");
      var previewBtn = document.getElementById("modePreview");
      if (previewBtn) previewBtn.click();
      check(document.getElementById("draftPreview").innerText.indexOf("儲存格 B2") !== -1, "preview cites cell");
      check(document.getElementById("draftPreview").innerText.indexOf("975") === -1, "preview does not add 321 and 654");
      var missing = document.getElementById("missingPreview").innerText;
      check(missing.indexOf("年報附表的氣候相關資訊，數字要和永續報告書一致。") !== -1, "scan missing reminder");
      check(missing.indexOf("7.02 附錄二、氣候相關資訊對應評鑑 E-11，請與 6.01 一併檢視。") !== -1, "scan missing 7.02");
      check(missing.indexOf("待補") !== -1 || missing.indexOf("範疇三") !== -1, "gaps remain");
      check(document.body.innerText.indexOf("88888") === -1, "template number absent");
      return problems;
    } + ")()");
    if (!scanCheck || scanCheck.length) {
      console.error("scan checks:\n" + (scanCheck || ["no result"]).join("\n"));
      console.error("scope value after wait: " + scannedValue);
      var status = await cdp.eval("document.getElementById('status').textContent");
      console.error("status: " + status);
      failed = true;
    } else {
      console.log("scan checks passed");
    }
    await cdp.eval("var field = document.querySelector('input[data-cell-table=\"t602_ghg\"][data-cell-row=\"scope1\"][data-cell-col=\"y0\"]'); if (field) field.scrollIntoView({block:'center'});");
    await sleep(250);
    var sourceShot = await cdp.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(ARTIFACTS, "esg-writer-source.png"), Buffer.from(sourceShot.data, "base64"));

    var urls = cdp.events.filter(function (event) {
      return event.method === "Network.requestWillBeSent";
    }).map(function (event) {
      return event.params.request.url;
    });
    var remote = urls.filter(function (url) {
      return url.indexOf("http://") === 0 || url.indexOf("https://") === 0;
    });
    if (remote.length) {
      console.error("network requests:\n" + remote.join("\n"));
      failed = true;
    } else {
      console.log("no http requests");
    }
    ws.close();
  } finally {
    chrome.kill("SIGKILL");
  }
  if (failed) process.exit(1);
}

main().catch(function (error) {
  console.error(error);
  process.exit(1);
});
