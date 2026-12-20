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
const CDP_PORT = 9237;
const HTTP_PORT = 3095;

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
  async waitFor(expr, sessionId, timeoutMs = 5000) {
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
  close() {
    this.ws.close();
  }
}

async function runViewport(client, width, height, { reducedMotion = false } = {}) {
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
  if (reducedMotion) {
    await client.send(
      "Emulation.setEmulatedMedia",
      { features: [{ name: "prefers-reduced-motion", value: "reduce" }] },
      sessionId
    );
  }

  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await client.waitFor(
    `Boolean(document.readyState === 'complete' && window.innerWidth === ${width} && getComputedStyle(document.body).overflowX === 'hidden')`,
    sessionId
  );
  await new Promise((r) => setTimeout(r, 200));

  const consoleErrors = client.events.slice(eventStart).filter(
    (e) =>
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error") ||
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Log.entryAdded" && e.params?.entry?.level === "error")
  );
  assert.equal(consoleErrors.length, 0, `Console errors at ${width}px: ${consoleErrors.length}`);

  const audit = await client.evalJS(
    `(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const track = document.querySelector('#experience .border-l-4');
      const dots = Array.from(document.querySelectorAll('#experience .timeline-dot'));
      const trackCenter = track ? track.getBoundingClientRect().left + 2 : null;
      const dotOffsets = dots.map((d) => {
        const r = d.getBoundingClientRect();
        return Math.round(r.left + r.width / 2 - trackCenter);
      });

      const anchors = ['top', 'about', 'skills', 'experience', 'achievements', 'projects', 'coding-stats', 'contact'];
      const scrollMargins = Object.fromEntries(
        anchors.map((id) => {
          const el = document.getElementById(id);
          return [id, el ? getComputedStyle(el).scrollMarginTop : null];
        })
      );

      const labelledArticles = Array.from(
        document.querySelectorAll('#skills article, #experience article, #achievements article')
      );
      const validLabelledBy = labelledArticles.every((el) => {
        const labelId = el.getAttribute('aria-labelledby');
        return Boolean(labelId && document.getElementById(labelId));
      });

      const bodyText = document.body.innerText;
      return {
        width: window.innerWidth,
        overflowX,
        dotOffsets,
        scrollMargins,
        validLabelledBy,
        achievementsCount: document.querySelectorAll('#achievements article').length,
        skillsCount: document.querySelectorAll('#skills .skill-category-card').length,
        experiencesCount: document.querySelectorAll('#experience .timeline-entry').length,
        hasProductMatters: bodyText.includes('PRODUCT MATTERS 5.0'),
        hasCccMerit: bodyText.includes('TOP 18 / 95'),
        excludedAcademicStripAbsent: !bodyText.includes('ACADEMIC_RECORD'),
        excludedSkillsFilterAbsent: !bodyText.includes('ALL DOMAINS'),
        excludedCopyRefAbsent: !bodyText.includes('COPY REF'),
        excludedBreakdownBtnAbsent: !bodyText.includes('STUDENT READINESS SCORE ENGINE BREAKDOWN'),
      };
    })()`,
    sessionId
  );

  assert.equal(audit.overflowX, false, `Horizontal overflow at ${width}px`);
  assert.deepEqual(audit.dotOffsets, [0, 0, 0], `Misaligned dots at ${width}px: ${audit.dotOffsets}`);
  assert.equal(audit.scrollMargins.top, "80px", "Hero #top scroll-mt-20 should remain 80px");
  for (const key of ["about", "skills", "experience", "achievements", "projects", "coding-stats", "contact"]) {
    assert.equal(audit.scrollMargins[key], "88px", `${key} scroll-margin-top should be 88px`);
  }
  assert.equal(audit.validLabelledBy, true, "All section article landmarks must resolve aria-labelledby");
  assert.equal(audit.achievementsCount, 9);
  assert.equal(audit.skillsCount, 6);
  assert.equal(audit.experiencesCount, 3);
  assert.equal(audit.hasProductMatters, true);
  assert.equal(audit.hasCccMerit, true);
  assert.equal(audit.excludedAcademicStripAbsent, true);
  assert.equal(audit.excludedSkillsFilterAbsent, true);
  assert.equal(audit.excludedCopyRefAbsent, true);
  assert.equal(audit.excludedBreakdownBtnAbsent, true);

  let rmCheck = null;
  if (reducedMotion) {
    await client.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 500, y: 500 }, sessionId);
    await new Promise((r) => setTimeout(r, 120));
    rmCheck = await client.evalJS(
      `({
        duplicateDisplay: getComputedStyle(document.querySelector('.marquee-duplicate')).display,
        cursorLeft: document.querySelector('#cursor')?.style?.left || '',
      })`,
      sessionId
    );
    assert.equal(rmCheck.duplicateDisplay, "none");
    assert.equal(rmCheck.cursorLeft, "");
  }

  await client.send("Target.disposeBrowserContext", { browserContextId });
  return { width: audit.width, dotOffsets: audit.dotOffsets, scrollMargins: audit.scrollMargins, ...(rmCheck ? { rmCheck } : {}) };
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("Missing out/ directory. Run `npm run build` first.");
  }
  const browser = findBrowser();
  const server = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-day3-"));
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
      reducedMotion: await runViewport(client, 1440, 900, { reducedMotion: true }),
    };
    console.log("DAY3_VERIFY_OK:", JSON.stringify(summary));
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
  console.error("DAY3_VERIFY_FAILED:", err);
  process.exit(1);
});
