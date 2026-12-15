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
const CDP_PORT = 9236;
const HTTP_PORT = 3094;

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
  await new Promise((r) => setTimeout(r, 1200));

  const consoleErrors = client.events.slice(eventStart).filter(
    (e) =>
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error") ||
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Log.entryAdded" && e.params?.entry?.level === "error")
  );

  const metrics = await client.evalJS(
    `(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const track = document.querySelector('#experience .border-l-4');
      const dots = Array.from(document.querySelectorAll('#experience .timeline-dot'));
      const trackCenter = track ? track.getBoundingClientRect().left + 2 : null;
      const dotOffsets = dots.map((d) => {
        const r = d.getBoundingClientRect();
        return Math.round(r.left + r.width / 2 - trackCenter);
      });
      const achScrollMargin = getComputedStyle(document.querySelector('#achievements')).scrollMarginTop;
      return { width: window.innerWidth, overflowX, dotOffsets, achScrollMargin };
    })()`,
    sessionId
  );

  if (metrics.overflowX) throw new Error(`Horizontal overflow at ${width}px`);
  if (metrics.dotOffsets.some((offset) => offset !== 0)) {
    throw new Error(`Misaligned timeline dots at ${width}px: ${metrics.dotOffsets.join(",")}`);
  }
  if (consoleErrors.length > 0) {
    throw new Error(`Console errors at ${width}px: ${consoleErrors.length}`);
  }

  let interactive = null;
  if (width === 1440) {
    // 1. Expand CCC breakdown and verify Escape collapses and restores focus
    await client.evalJS(
      `document.querySelector('#experience button[aria-controls="experience-breakdown-ccc-internship"]').click()`,
      sessionId
    );
    await client.evalJS(
      `document.querySelector('#experience button[aria-controls="experience-breakdown-ccc-internship"]').focus()`,
      sessionId
    );
    await client.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }, sessionId);
    await client.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }, sessionId);
    const cccAfterEsc = await client.evalJS(
      `({
        expanded: document.querySelector('#experience button[aria-controls="experience-breakdown-ccc-internship"]').getAttribute('aria-expanded'),
        focusedCtrl: document.activeElement?.getAttribute('aria-controls') || null,
        copyBtnPresent: Boolean(document.querySelector('#experience button[aria-label*="INT-05260726-367"]'))
      })`,
      sessionId
    );

    // 2. Test Skills ArrowRight keyboard navigation, filter, and Reset
    await client.evalJS(`document.querySelector('#skills button').focus()`, sessionId);
    await client.send("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 }, sessionId);
    await client.send("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 }, sessionId);
    const arrowFocusLabel = await client.evalJS(`document.activeElement?.textContent?.trim()`, sessionId);

    await client.evalJS(`document.querySelectorAll('#skills [role="group"] button')[3].click()`, sessionId);
    await new Promise((r) => setTimeout(r, 80));
    const filteredCards = await client.evalJS(
      `Array.from(document.querySelectorAll('#skills .skill-category-card')).filter((c) => !c.hasAttribute('hidden')).length`,
      sessionId
    );
    await client.evalJS(`Array.from(document.querySelectorAll('#skills button')).find((b) => b.textContent.trim() === 'Reset')?.click()`, sessionId);
    await new Promise((r) => setTimeout(r, 80));
    const resetCards = await client.evalJS(
      `Array.from(document.querySelectorAll('#skills .skill-category-card')).filter((c) => !c.hasAttribute('hidden')).length`,
      sessionId
    );

    if (
      cccAfterEsc.expanded !== "false" ||
      cccAfterEsc.focusedCtrl !== "experience-breakdown-ccc-internship" ||
      !cccAfterEsc.copyBtnPresent
    ) {
      throw new Error(`CCC interactive check failed: ${JSON.stringify(cccAfterEsc)}`);
    }
    if (arrowFocusLabel !== "Web & Backend" || filteredCards !== 2 || resetCards !== 6) {
      throw new Error(`Skills interactive check failed: arrow=${arrowFocusLabel}, filtered=${filteredCards}, reset=${resetCards}`);
    }
    interactive = { ...cccAfterEsc, arrowFocusLabel, filteredCards, resetCards };
  }

  await client.send("Target.disposeBrowserContext", { browserContextId });
  return { ...metrics, ...(interactive ? { interactive } : {}) };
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
