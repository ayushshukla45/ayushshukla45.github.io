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
const CDP_PORT = 9242;
const HTTP_PORT = 3100;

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

async function verifyStaticHttpEndpoints() {
  for (const rel of ["/", "/robots.txt", "/sitemap.xml", "/og-image.png", "/favicon.svg"]) {
    const res = await fetch(`http://127.0.0.1:${HTTP_PORT}${rel}`);
    assert.equal(res.status, 200, `Expected HTTP 200 for ${rel}, got ${res.status}`);
  }
  const mediaDir = path.join(OUT_DIR, "_next", "static", "media");
  assert.ok(fs.existsSync(mediaDir), "Missing out/_next/static/media font output");
  const woff2Files = fs.readdirSync(mediaDir).filter((f) => f.endsWith(".woff2"));
  assert.ok(woff2Files.length >= 2, `Expected self-hosted .woff2 files in ${mediaDir}, found ${woff2Files.length}`);
  return { woff2Count: woff2Files.length };
}

async function runViewportChecks(client, width, height) {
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

  await client.send(
    "Page.addScriptToEvaluateOnNewDocument",
    {
      source: `
        window.__clsTotal = 0;
        if ('PerformanceObserver' in window) {
          try {
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) window.__clsTotal += entry.value;
              }
            }).observe({ type: 'layout-shift', buffered: true });
          } catch {}
        }
      `,
    },
    sessionId
  );

  const detachStub = await attachGitHubStub(client, sessionId);
  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await new Promise((r) => setTimeout(r, 1200));

  const consoleErrors = client.events.slice(eventStart).filter(
    (e) =>
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error") ||
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Log.entryAdded" && e.params?.entry?.level === "error")
  );
  assert.equal(consoleErrors.length, 0, `Browser errors at ${width}px: ${JSON.stringify(consoleErrors)}`);

  const audit = await client.evalJS(
    `(async () => {
      await document.fonts.ready;
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const googleFontLinks = Array.from(document.querySelectorAll('link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]')).length;
      const portraitPreload = document.querySelector('link[rel="preload"][as="image"][href="/Assets/profile/ayush-portrait.jpg"]');
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
      const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content') || '';
      const ogSiteName = document.querySelector('meta[property="og:site_name"]')?.getAttribute('content') || '';
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';
      const ogWidth = document.querySelector('meta[property="og:image:width"]')?.getAttribute('content') || '';
      const ogHeight = document.querySelector('meta[property="og:image:height"]')?.getAttribute('content') || '';
      const twitterCard = document.querySelector('meta[name="twitter:card"]')?.getAttribute('content') || '';
      const ldRaw = document.querySelector('script[type="application/ld+json"]')?.textContent || '{}';
      const ld = JSON.parse(ldRaw);

      const heroImg = document.querySelector('#top img[src="/Assets/profile/ayush-portrait.jpg"]');
      const bodyFont = getComputedStyle(document.body).fontFamily;
      const monoEl = document.querySelector('#top p.font-mono');
      const monoFont = monoEl ? getComputedStyle(monoEl).fontFamily : '';

      return {
        overflowX,
        googleFontLinks,
        hasPortraitPreload: Boolean(portraitPreload),
        canonical,
        robots,
        ogTitle,
        ogSiteName,
        ogImage,
        ogWidth,
        ogHeight,
        twitterCard,
        ldGraph: ld['@graph'] || [],
        heroImg: heroImg
          ? {
              complete: heroImg.complete,
              naturalWidth: heroImg.naturalWidth,
              naturalHeight: heroImg.naturalHeight,
              loading: heroImg.getAttribute('loading'),
              decoding: heroImg.getAttribute('decoding'),
              fetchPriority: heroImg.getAttribute('fetchpriority'),
            }
          : null,
        bodyFont,
        monoFont,
        fontsLoaded: document.fonts.size,
        cls: Number((window.__clsTotal || 0).toFixed(4)),
      };
    })()`,
    sessionId
  );

  assert.equal(audit.overflowX, false, `Horizontal overflow at ${width}px`);
  assert.equal(audit.googleFontLinks, 0, "External fonts.googleapis/gstatic links must stay removed");
  assert.equal(audit.hasPortraitPreload, true, "Missing <link rel='preload' as='image'> for hero portrait");
  assert.equal(audit.canonical, "https://ayushshukla45.github.io/");
  assert.ok(audit.robots.includes("index") && audit.robots.includes("follow"));
  assert.ok(audit.ogTitle.includes("Ayush Shukla"));
  assert.ok(audit.ogSiteName.includes("Ayush Shukla"));
  assert.equal(audit.ogImage, "https://ayushshukla45.github.io/og-image.png");
  assert.equal(audit.ogWidth, "1200");
  assert.equal(audit.ogHeight, "630");
  assert.equal(audit.twitterCard, "summary_large_image");

  assert.equal(audit.ldGraph.length, 2, "JSON-LD @graph must include Person and WebSite");
  const personNode = audit.ldGraph.find((n) => n["@type"] === "Person");
  const websiteNode = audit.ldGraph.find((n) => n["@type"] === "WebSite");
  assert.ok(personNode && personNode.name === "Ayush Shukla" && personNode.sameAs?.length === 4);
  assert.ok(websiteNode && websiteNode.publisher?.["@id"] === personNode["@id"]);

  assert.ok(audit.heroImg?.complete && audit.heroImg.naturalWidth === 963 && audit.heroImg.naturalHeight === 963);
  assert.equal(audit.heroImg.loading, "eager");
  assert.equal(audit.heroImg.decoding, "sync");
  assert.equal(audit.heroImg.fetchPriority, "high");
  assert.ok(audit.fontsLoaded >= 2, `Expected >= 2 self-hosted font faces loaded, got ${audit.fontsLoaded}`);
  assert.ok(audit.cls < 0.05, `Expected low CLS (< 0.05), got ${audit.cls}`);

  detachStub();
  await client.send("Target.disposeBrowserContext", { browserContextId });
  return {
    width,
    cls: audit.cls,
    fontsLoaded: audit.fontsLoaded,
    fetchPriority: audit.heroImg.fetchPriority,
    ldTypes: audit.ldGraph.map((n) => n["@type"]),
  };
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("Missing out/ directory. Run `npm run build` first.");
  }
  const browser = findBrowser();
  const server = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-day8-"));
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
    const httpMeta = await verifyStaticHttpEndpoints();
    const version = await waitForEndpoint(`http://127.0.0.1:${CDP_PORT}/json/version`);
    client = new CDPClient(version.webSocketDebuggerUrl);
    await client.connect();

    const summary = {
      ...httpMeta,
      v375: await runViewportChecks(client, 375, 812),
      v1440: await runViewportChecks(client, 1440, 900),
    };
    console.log("DAY8_VERIFY_OK:", JSON.stringify(summary));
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
  console.error("DAY8_VERIFY_FAILED:", err);
  process.exit(1);
});
