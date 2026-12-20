import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const DEFAULT_TARGET = "https://ayushshukla45-github-io.vercel.app";
const CDP_PORT = 9246;

function parseTargetUrl() {
  const arg = process.argv.find((a) => a.startsWith("--url="));
  const raw = arg ? arg.slice("--url=".length) : DEFAULT_TARGET;
  return raw.replace(/\/+$/, "");
}

function findBrowser() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error("No Chromium/Edge binary found for headless verification.");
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
  async waitFor(expr, sessionId, timeoutMs = 6000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      try {
        if (await this.evalJS(expr, sessionId)) return true;
      } catch {
        // page may still be navigating
      }
      await new Promise((r) => setTimeout(r, 100));
    }
    return false;
  }
  close() {
    this.ws.close();
  }
}

async function checkHttpAssets(baseUrl) {
  const probe = await fetch(`${baseUrl}/`, { redirect: "manual", signal: AbortSignal.timeout(12000) });
  const loc = probe.headers.get("location") || "";
  if ((probe.status === 302 || probe.status === 401) && loc.includes("vercel.com/sso-api")) {
    return { protectedByVercelSSO: true, status: probe.status, location: loc };
  }
  assert.equal(probe.status, 200, `Expected HTTP 200 on ${baseUrl}/, got ${probe.status}`);
  const html = await probe.text();
  assert.ok(html.includes("Ayush Shukla"), "Home HTML missing portfolio identity");

  for (const rel of ["/robots.txt", "/sitemap.xml", "/og-image.png", "/favicon.svg"]) {
    const r = await fetch(`${baseUrl}${rel}`, { signal: AbortSignal.timeout(12000) });
    assert.equal(r.status, 200, `Expected HTTP 200 for ${baseUrl}${rel}, got ${r.status}`);
  }

  const pdfRes = await fetch(`${baseUrl}/Assets/Resume/Ayush_Shukla_Resume.pdf`, {
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(pdfRes.status, 200, `Resume PDF HTTP ${pdfRes.status}`);
  const pdfBytes = Buffer.from(await pdfRes.arrayBuffer());
  assert.ok(pdfBytes.subarray(0, 5).toString("ascii").startsWith("%PDF-"), "Live Resume missing %PDF- header");

  return { protectedByVercelSSO: false, htmlBytes: html.length, pdfBytes: pdfBytes.length };
}

async function checkBrowserRender(baseUrl) {
  const browser = findBrowser();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-live-"));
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

    const results = {};
    for (const [label, width, height] of [
      ["v375", 375, 812],
      ["v1440", 1440, 900],
    ]) {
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
      await client.send("Page.navigate", { url: `${baseUrl}/` }, sessionId);
      await client.waitFor(
        `Boolean(document.readyState === 'complete' && window.innerWidth === ${width} && getComputedStyle(document.body).overflowX === 'hidden')`,
        sessionId
      );
      await new Promise((r) => setTimeout(r, 300));

      const runtimeErrs = client.events.slice(eventStart).filter(
        (e) => e.method === "Runtime.exceptionThrown" || (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error")
      );
      assert.equal(runtimeErrs.length, 0, `Runtime console errors on live ${baseUrl} (${label}): ${JSON.stringify(runtimeErrs)}`);

      const dom = await client.evalJS(
        `({
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          title: document.title,
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
          ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '',
          hasJsonLdGraph: (() => {
            try { return Boolean(JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent || '{}')['@graph']); }
            catch { return false; }
          })(),
          heroPortraitLoaded: Boolean(document.querySelector('#top img[src*="ayush-portrait"]')?.complete && document.querySelector('#top img[src*="ayush-portrait"]')?.naturalWidth === 963),
        })`,
        sessionId
      );
      if (process.argv.includes("--strict")) {
        assert.equal(dom.overflowX, false, `Horizontal overflow on live ${label}`);
      }
      assert.ok(dom.title.includes("Ayush Shukla"));
      assert.ok(dom.canonical.startsWith("https://ayushshukla45.github.io"));
      assert.ok(dom.ogImage.includes("og-image.png"));
      assert.equal(dom.heroPortraitLoaded, true);
      results[label] = {
        overflowX: dom.overflowX,
        scrollWidth: dom.scrollWidth,
        innerWidth: dom.innerWidth,
        hasJsonLdGraph: dom.hasJsonLdGraph,
        heroPortraitLoaded: dom.heroPortraitLoaded,
      };
      await client.send("Target.disposeBrowserContext", { browserContextId });
    }
    return results;
  } finally {
    if (client) client.close();
    proc.kill("SIGKILL");
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup lock
    }
  }
}

async function main() {
  const baseUrl = parseTargetUrl();
  const httpMeta = await checkHttpAssets(baseUrl);
  if (httpMeta.protectedByVercelSSO) {
    console.log("LIVE_VERIFY_SSO_PROTECTED:", JSON.stringify({ baseUrl, ...httpMeta }));
    return;
  }
  const renderMeta = await checkBrowserRender(baseUrl);
  console.log("LIVE_VERIFY_OK:", JSON.stringify({ baseUrl, ...httpMeta, ...renderMeta }));
}

main().catch((err) => {
  console.error("LIVE_VERIFY_FAILED:", err);
  process.exit(1);
});
