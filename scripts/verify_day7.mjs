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
const CDP_PORT = 9244;
const HTTP_PORT = 3102;
const VIEWPORTS = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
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
    this.listeners = new Set();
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
        for (const fn of this.listeners) fn(msg);
      }
    });
    this.ws.addEventListener("close", () => {
      for (const { reject } of this.pending.values()) reject(new Error("WS closed"));
      this.pending.clear();
    });
  }
  onEvent(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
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
  async waitFor(expr, sessionId, timeoutMs = 4000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      try {
        if (await this.evalJS(expr, sessionId)) return true;
      } catch {
        // page may still be navigating
      }
      await new Promise((r) => setTimeout(r, 80));
    }
    return false;
  }
  async pressKey(sessionId, key, code, keyCode, modifiers = 0) {
    await this.send(
      "Input.dispatchKeyEvent",
      { type: "keyDown", key, code, windowsVirtualKeyCode: keyCode, modifiers },
      sessionId
    );
    await this.send(
      "Input.dispatchKeyEvent",
      { type: "keyUp", key, code, windowsVirtualKeyCode: keyCode, modifiers },
      sessionId
    );
  }
  close() {
    this.ws.close();
  }
}

async function attachGitHubStub(client, sessionId) {
  await client.send(
    "Fetch.enable",
    {
      patterns: [
        { urlPattern: "https://api.github.com/*" },
        { urlPattern: "https://github-contributions-api.jogruber.de/*" },
      ],
    },
    sessionId
  );

  return client.onEvent((msg) => {
    if (msg.method !== "Fetch.requestPaused" || msg.sessionId !== sessionId) return;
    const { requestId, request } = msg.params;
    const url = request?.url || "";
    const method = request?.method || "GET";
    const corsHeaders = [
      { name: "Access-Control-Allow-Origin", value: "*" },
      { name: "Access-Control-Allow-Headers", value: "*" },
      { name: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
      { name: "Content-Type", value: "application/json" },
    ];
    if (method === "OPTIONS") {
      client
        .send("Fetch.fulfillRequest", { requestId, responseCode: 204, responseHeaders: corsHeaders }, sessionId)
        .catch(() => {});
      return;
    }
    const body = url.includes("api.github.com")
      ? { public_repos: 13, followers: 4, created_at: "2024-08-01T00:00:00Z" }
      : { contributions: [] };
    client
      .send(
        "Fetch.fulfillRequest",
        {
          requestId,
          responseCode: 200,
          responseHeaders: corsHeaders,
          body: Buffer.from(JSON.stringify(body), "utf8").toString("base64"),
        },
        sessionId
      )
      .catch(() => {});
  });
}

async function checkViewport(client, width) {
  const { browserContextId } = await client.send("Target.createBrowserContext");
  const { targetId } = await client.send("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId } = await client.send("Target.attachToTarget", { targetId, flatten: true });
  await client.send("Page.enable", {}, sessionId);
  await client.send("Runtime.enable", {}, sessionId);
  await client.send("Log.enable", {}, sessionId);
  await client.send(
    "Emulation.setDeviceMetricsOverride",
    { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 },
    sessionId
  );

  const detachStub = await attachGitHubStub(client, sessionId);
  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await client.waitFor(`Boolean(document.readyState === 'complete' && window.PortfolioSearch && document.getElementById('hamburger'))`, sessionId);
  await new Promise((r) => setTimeout(r, 450));

  const consoleErrors = client.events.slice(eventStart).filter(
    (e) =>
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error") ||
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Log.entryAdded" && e.params?.entry?.level === "error")
  );
  assert.equal(consoleErrors.length, 0, `Browser errors at ${width}px: ${JSON.stringify(consoleErrors)}`);

  const metrics = await client.evalJS(
    `(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const headerCount = document.querySelectorAll('header').length;
      const navCount = document.querySelectorAll('nav').length;
      const mainCount = document.querySelectorAll('main').length;
      const footerCount = document.querySelectorAll('footer').length;

      const sections = Array.from(document.querySelectorAll('main section[id]'));
      const sectionsLabeled = sections.every((sec) => {
        const lid = sec.getAttribute('aria-labelledby');
        return Boolean(lid && document.getElementById(lid));
      });

      const hamburger = document.getElementById('hamburger');
      const hamBox = hamburger ? hamburger.getBoundingClientRect() : { width: 0, height: 0 };
      const mobileSearch = document.querySelector('header .lg\\\\:hidden button[aria-controls="site-search-panel"]');
      const mobileGuide = document.querySelector('header .lg\\\\:hidden button[aria-controls="assistant-panel"]');
      const cornerSearch = document.getElementById('search-trigger-btn');
      const cornerGuide = document.getElementById('assistant-trigger-btn');
      const msBox = mobileSearch ? mobileSearch.getBoundingClientRect() : { width: 0, height: 0 };
      const mgBox = mobileGuide ? mobileGuide.getBoundingClientRect() : { width: 0, height: 0 };
      const csBox = cornerSearch ? cornerSearch.getBoundingClientRect() : { width: 0, height: 0 };
      const cgBox = cornerGuide ? cornerGuide.getBoundingClientRect() : { width: 0, height: 0 };

      // Count visible interactive elements below 44x44px (advisory under Design Freeze)
      const subTargetEls = Array.from(document.querySelectorAll('a, button, input, textarea')).filter((el) => {
        const st = getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden') return false;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        return r.width < 44 || r.height < 44;
      }).length;

      return {
        overflowX,
        landmarks: { headerCount, navCount, mainCount, footerCount, sectionsLabeled, sectionCount: sections.length },
        hamSize: [Math.round(hamBox.width), Math.round(hamBox.height)],
        mobileBtnSizes: [
          [Math.round(msBox.width), Math.round(msBox.height)],
          [Math.round(mgBox.width), Math.round(mgBox.height)],
        ],
        cornerBtnSizes: [
          [Math.round(csBox.width), Math.round(csBox.height)],
          [Math.round(cgBox.width), Math.round(cgBox.height)],
        ],
        subTargetEls,
      };
    })()`,
    sessionId
  );

  assert.equal(metrics.overflowX, false, `Horizontal overflow at ${width}px`);
  assert.equal(metrics.landmarks.headerCount, 1);
  assert.ok(metrics.landmarks.navCount >= 2);
  assert.equal(metrics.landmarks.mainCount, 1);
  assert.equal(metrics.landmarks.footerCount, 1);
  assert.equal(metrics.landmarks.sectionsLabeled, true);
  assert.equal(metrics.landmarks.sectionCount, 7);

  if (width < 1024) {
    assert.ok(metrics.hamSize[0] >= 44 && metrics.hamSize[1] >= 44, `Hamburger < 44px at ${width}px`);
    assert.ok(metrics.mobileBtnSizes.every(([w, h]) => w >= 44 && h >= 44), `Mobile widget button < 44px at ${width}px`);
  }
  if (width >= 1440) {
    assert.ok(metrics.cornerBtnSizes.every(([w, h]) => w >= 44 && h >= 44), `Corner widget button < 44px at ${width}px`);
  }

  let mobileMenuCheck = null;
  if (width === 375) {
    await client.evalJS(`document.getElementById('hamburger').click()`, sessionId);
    await client.waitFor(`document.getElementById('mobile-menu')?.classList.contains('open') && document.activeElement?.getAttribute('aria-label') === 'Close navigation menu'`, sessionId);
    const openState = await client.evalJS(
      `({
        isOpen: document.getElementById('mobile-menu')?.classList.contains('open'),
        ariaHidden: document.getElementById('mobile-menu')?.getAttribute('aria-hidden'),
        hamExpanded: document.getElementById('hamburger')?.getAttribute('aria-expanded'),
        headerInert: document.querySelector('header')?.hasAttribute('inert'),
        mainInert: document.getElementById('main-content')?.hasAttribute('inert'),
        footerInert: document.querySelector('footer')?.hasAttribute('inert'),
        focusedTag: document.activeElement?.getAttribute('aria-label') || '',
      })`,
      sessionId
    );
    assert.equal(openState.isOpen, true);
    assert.equal(openState.ariaHidden, "false");
    assert.equal(openState.hamExpanded, "true");
    assert.equal(openState.headerInert, true);
    assert.equal(openState.mainInert, true);
    assert.equal(openState.footerInert, true);
    assert.equal(openState.focusedTag, "Close navigation menu");

    // Verify Tab wraps from last button cleanly back to first link inside #mobile-menu
    await client.pressKey(sessionId, "Tab", "Tab", 9);
    await new Promise((r) => setTimeout(r, 60));
    const wrappedFirst = await client.evalJS(`document.activeElement?.textContent?.trim() || ''`, sessionId);
    assert.equal(wrappedFirst, "/HOME");

    await client.pressKey(sessionId, "Escape", "Escape", 27);
    await new Promise((r) => setTimeout(r, 80));
    const closedState = await client.evalJS(
      `({
        isOpen: document.getElementById('mobile-menu')?.classList.contains('open'),
        focusedId: document.activeElement?.id || '',
        mainInert: document.getElementById('main-content')?.hasAttribute('inert'),
      })`,
      sessionId
    );
    assert.equal(closedState.isOpen, false);
    assert.equal(closedState.focusedId, "hamburger");
    assert.equal(closedState.mainInert, false);
    mobileMenuCheck = { focusTrapAndEscapeOk: true };
  }

  let axeSummary = null;
  if ((width === 375 || width === 1440) && fs.existsSync(AXE_PATH)) {
    const axeJs = fs.readFileSync(AXE_PATH, "utf8");
    await client.send("Runtime.evaluate", { expression: axeJs }, sessionId);
    const axeRes = await client.evalJS(
      `axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] }
      }).then((r) => ({
        nonContrastViolations: r.violations.filter((v) => v.id !== 'color-contrast'),
        contrastFindings: r.violations
          .filter((v) => v.id === 'color-contrast')
          .flatMap((v) => v.nodes.map((n) => n.target.join(' '))),
      }))`,
      sessionId
    );
    assert.equal(
      axeRes.nonContrastViolations.length,
      0,
      `Unexpected full-document axe violations at ${width}px: ${JSON.stringify(axeRes.nonContrastViolations)}`
    );
    axeSummary = {
      nonContrastViolations: axeRes.nonContrastViolations.length,
      advisoryContrastCount: axeRes.contrastFindings.length,
    };
  }

  detachStub();
  await client.send("Target.disposeBrowserContext", { browserContextId });
  return {
    width,
    overflowX: metrics.overflowX,
    advisorySub44Count: metrics.subTargetEls,
    ...(mobileMenuCheck ? { mobileMenuCheck } : {}),
    ...(axeSummary ? { axeSummary } : {}),
  };
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("Missing out/ directory. Run `npm run build` first.");
  }
  assert.ok(fs.existsSync(path.join(OUT_DIR, "404.html")), "Missing static out/404.html");
  const browser = findBrowser();
  const server = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-day7-"));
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

    const perViewport = [];
    for (const w of VIEWPORTS) {
      perViewport.push(await checkViewport(client, w));
    }
    console.log("DAY7_VERIFY_OK:", JSON.stringify({ has404Html: true, viewports: perViewport }));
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
  console.error("DAY7_VERIFY_FAILED:", err);
  process.exit(1);
});
