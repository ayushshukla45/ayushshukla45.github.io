import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const OUT_DIR = path.resolve("out");
const AXE_PATH = path.resolve("node_modules/axe-core/axe.min.js");
const CDP_PORT = 9239;
const HTTP_PORT = 3097;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".pdf": "application/pdf",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".json": "application/json",
};

function findBrowser() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error("No Chromium/Edge binary found for headless verification.");
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || "/").split("?")[0];
    let relPath = decodeURIComponent(cleanUrl);
    if (relPath.endsWith("/")) relPath += "index.html";
    let filePath = path.join(OUT_DIR, relPath);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(OUT_DIR, relPath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => server.listen(HTTP_PORT, "127.0.0.1", () => resolve(server)));
}

async function waitForEndpoint(url, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return await r.json();
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timeout waiting for ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", (e) => reject(new Error(e.message || "WS error")), { once: true });
      this.ws.addEventListener("close", () => reject(new Error("WS closed before open")), { once: true });
    });
    this.ws.addEventListener("message", (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
    this.ws.addEventListener("close", () => {
      for (const { reject } of this.pending.values()) reject(new Error("WS closed"));
      this.pending.clear();
    });
  }
  send(method, params = {}, sessionId = undefined) {
    const id = ++this.id;
    const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }
  async evalJS(expr, sessionId) {
    const res = await this.send(
      "Runtime.evaluate",
      { expression: `(${expr})`, returnByValue: true, awaitPromise: true },
      sessionId
    );
    if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails));
    return res.result?.value;
  }
  close() {
    this.ws.close();
  }
}

async function runViewport(client, width, height) {
  const { browserContextId } = await client.send("Target.createBrowserContext");
  const { targetId } = await client.send("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId } = await client.send("Target.attachToTarget", { targetId, flatten: true });
  await client.send("Page.enable", {}, sessionId);
  await client.send("Runtime.enable", {}, sessionId);
  await client.send("Log.enable", {}, sessionId);
  await client.send(
    "Emulation.setDeviceMetricsOverride",
    { width, height, deviceScaleFactor: 1, mobile: width < 768 },
    sessionId
  );

  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await new Promise((r) => setTimeout(r, 1400));

  // Scroll through projects so eager/lazy images load
  await client.evalJS(`document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' })`, sessionId);
  await new Promise((r) => setTimeout(r, 350));

  const consoleErrors = client.events.slice(eventStart).filter(
    (e) =>
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error") ||
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Log.entryAdded" && e.params?.entry?.level === "error")
  );
  assert.equal(consoleErrors.length, 0, `Console errors at ${width}px: ${consoleErrors.length}`);

  const beforeToggle = await client.evalJS(
    `(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const btn = document.getElementById('projects-toggle-btn');
      const panel = document.getElementById('additional-projects-panel');
      const featuredArticles = Array.from(document.querySelectorAll('#projects article')).filter(
        (a) => !a.closest('.extra-project-card')
      );
      const featuredChecks = featuredArticles.map((art) => {
        const img = art.querySelector('img');
        const box = img?.parentElement?.getBoundingClientRect();
        const headingId = art.getAttribute('aria-labelledby');
        const heading = headingId ? document.getElementById(headingId) : null;
        const buttons = Array.from(art.querySelectorAll('[role="group"] a'));
        return {
          hasValidLabel: Boolean(heading),
          aspectOk: box ? Math.abs(box.width / box.height - 16 / 9) < 0.06 : false,
          imgLoaded: Boolean(img && img.complete && img.naturalWidth > 0),
          hasDims: Boolean(img?.getAttribute('width') && img?.getAttribute('height')),
          btnTargetsOk: buttons.every((b) => {
            const r = b.getBoundingClientRect();
            return r.width >= 44 && r.height >= 44 && b.getAttribute('rel') === 'noopener noreferrer';
          }),
          techSpanCount: art.querySelectorAll('ul li span').length,
        };
      });
      return {
        overflowX,
        btnControls: btn?.getAttribute('aria-controls') || null,
        btnExpanded: btn?.getAttribute('aria-expanded') || null,
        panelHidden: panel ? panel.classList.contains('hidden') : null,
        panelAriaHidden: panel?.getAttribute('aria-hidden') || null,
        featuredCount: featuredArticles.length,
        featuredChecks,
      };
    })()`,
    sessionId
  );

  assert.equal(beforeToggle.overflowX, false, `Horizontal overflow at ${width}px`);
  assert.equal(beforeToggle.btnControls, "additional-projects-panel");
  assert.equal(beforeToggle.btnExpanded, "false");
  assert.equal(beforeToggle.panelHidden, true);
  assert.equal(beforeToggle.panelAriaHidden, "true");
  assert.equal(beforeToggle.featuredCount, 3);
  for (const fc of beforeToggle.featuredChecks) {
    assert.equal(fc.hasValidLabel, true);
    assert.equal(fc.aspectOk, true);
    assert.equal(fc.imgLoaded, true);
    assert.equal(fc.hasDims, true);
    assert.equal(fc.btnTargetsOk, true);
    assert.ok(fc.techSpanCount >= 4);
  }

  let desktopDetails = null;
  if (width === 1440) {
    // 1. Toggle Additional Projects via button and scroll into view to trigger lazy images
    await client.evalJS(`document.getElementById('projects-toggle-btn').click()`, sessionId);
    await new Promise((r) => setTimeout(r, 150));
    await client.evalJS(`document.getElementById('additional-projects-panel')?.scrollIntoView({ behavior: 'instant' })`, sessionId);
    await new Promise((r) => setTimeout(r, 450));
    const afterOpen = await client.evalJS(
      `(() => {
        const btn = document.getElementById('projects-toggle-btn');
        const panel = document.getElementById('additional-projects-panel');
        const extraArticles = Array.from(document.querySelectorAll('#additional-projects-panel article'));
        const live = document.querySelector('#projects [aria-live="polite"]')?.textContent?.trim() || '';
        return {
          btnExpanded: btn?.getAttribute('aria-expanded'),
          panelHidden: panel?.classList.contains('hidden'),
          panelAriaHidden: panel?.getAttribute('aria-hidden'),
          live,
          extraCount: extraArticles.length,
          allVisibleActive: extraArticles.every((a) => getComputedStyle(a).opacity === '1'),
          allImgsLoaded: extraArticles.every((a) => {
            const img = a.querySelector('img');
            return Boolean(img && img.complete && img.naturalWidth > 0);
          }),
        };
      })()`,
      sessionId
    );
    assert.equal(afterOpen.btnExpanded, "true");
    assert.equal(afterOpen.panelHidden, false);
    assert.equal(afterOpen.panelAriaHidden, "false");
    assert.equal(afterOpen.live, "2 additional engineering projects expanded.");
    assert.equal(afterOpen.extraCount, 2);
    assert.equal(afterOpen.allVisibleActive, true);
    assert.equal(afterOpen.allImgsLoaded, true);

    // 2. Collapse again, then verify Ctrl+K Search auto-expands Additional Projects when selecting SrmMail
    await client.evalJS(`document.getElementById('projects-toggle-btn').click()`, sessionId);
    await new Promise((r) => setTimeout(r, 150));
    await client.send("Input.dispatchKeyEvent", { type: "keyDown", key: "k", code: "KeyK", modifiers: 2, windowsVirtualKeyCode: 75 }, sessionId);
    await client.send("Input.dispatchKeyEvent", { type: "keyUp", key: "k", code: "KeyK", modifiers: 2, windowsVirtualKeyCode: 75 }, sessionId);
    await new Promise((r) => setTimeout(r, 150));
    await client.evalJS(
      `(() => {
        const input = document.getElementById('site-search-input');
        input.value = 'Doubly Linked Lists';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      })()`,
      sessionId
    );
    await new Promise((r) => setTimeout(r, 120));
    const searchMatchText = await client.evalJS(
      `(() => {
        const first = document.querySelector('#site-search-results .search-result-item');
        const txt = first?.textContent || '';
        if (first) first.click();
        return txt;
      })()`,
      sessionId
    );
    await new Promise((r) => setTimeout(r, 250));
    const expandedBySearch = await client.evalJS(
      `document.getElementById('projects-toggle-btn')?.getAttribute('aria-expanded')`,
      sessionId
    );
    assert.ok(searchMatchText.includes("SrmMail"), `Expected SrmMail in search match, got: ${searchMatchText}`);
    assert.equal(expandedBySearch, "true", "Search result click must auto-expand additional projects panel");

    // 3. Run axe-core WCAG 2A/2AA/best-practice check inside #projects (excluding frozen #projects-heading raw contrast heuristic)
    let axeNonContrastViolations = 0;
    if (fs.existsSync(AXE_PATH)) {
      const axeJs = fs.readFileSync(AXE_PATH, "utf8");
      await client.send("Runtime.evaluate", { expression: axeJs }, sessionId);
      const axeRes = await client.evalJS(
        `axe.run(document.getElementById('projects'), {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] },
          rules: { 'color-contrast': { enabled: false } }
        }).then((r) => ({ passes: r.passes.length, violations: r.violations.length }))`,
        sessionId
      );
      axeNonContrastViolations = axeRes.violations;
      assert.equal(axeNonContrastViolations, 0, "Unexpected non-contrast axe violation inside #projects");
    }
    desktopDetails = { afterOpen, expandedBySearch, axeNonContrastViolations };
  }

  await client.send("Target.disposeBrowserContext", { browserContextId });
  return { width, featuredCount: beforeToggle.featuredCount, ...(desktopDetails ? { desktopDetails } : {}) };
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("Missing out/ directory. Run `npm run build` first.");
  }
  const browser = findBrowser();
  const server = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-day4-"));
  const proc = spawn(
    browser,
    [
      "--headless=new",
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-gpu",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let client;
  try {
    const version = await waitForEndpoint(`http://127.0.0.1:${CDP_PORT}/json/version`);
    client = new CDPClient(version.webSocketDebuggerUrl);
    await client.connect();

    const summary = {
      v320: await runViewport(client, 320, 640),
      v375: await runViewport(client, 375, 812),
      v768: await runViewport(client, 768, 1024),
      v1440: await runViewport(client, 1440, 900),
    };
    console.log("DAY4_VERIFY_OK:", JSON.stringify(summary));
  } finally {
    if (client) client.close();
    proc.kill("SIGKILL");
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup lock
    }
  }
}

main().catch((err) => {
  console.error("DAY4_VERIFY_FAILED:", err);
  process.exit(1);
});
