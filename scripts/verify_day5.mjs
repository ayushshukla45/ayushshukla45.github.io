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
const CDP_PORT = 9240;
const HTTP_PORT = 3098;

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

function buildMockHeatmapDays() {
  const days = [];
  const base = Date.UTC(2026, 0, 1);
  for (let i = 0; i < 365; i++) {
    const d = new Date(base + i * 86400000);
    days.push({
      date: d.toISOString().slice(0, 10),
      count: i % 5,
      level: i % 5,
    });
  }
  return days;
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
  close() {
    this.ws.close();
  }
}

async function attachGitHubMock(client, sessionId, state) {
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

  const heatmapPayload = JSON.stringify({ contributions: buildMockHeatmapDays() });
  const profilePayload = JSON.stringify({
    public_repos: 13,
    followers: 4,
    created_at: "2024-08-01T00:00:00Z",
  });

  return client.onEvent((msg) => {
    if (msg.method !== "Fetch.requestPaused" || msg.sessionId !== sessionId) return;
    const { requestId, request } = msg.params;
    const url = request?.url || "";
    const method = request?.method || "GET";
    state.calls += 1;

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

    if (state.mode === "live") {
      const bodyStr = url.includes("api.github.com") ? profilePayload : heatmapPayload;
      client
        .send(
          "Fetch.fulfillRequest",
          {
            requestId,
            responseCode: 200,
            responseHeaders: corsHeaders,
            body: Buffer.from(bodyStr, "utf8").toString("base64"),
          },
          sessionId
        )
        .catch(() => {});
      return;
    }

    const errBody = JSON.stringify({ message: "API rate limit exceeded" });
    client
      .send(
        "Fetch.fulfillRequest",
        {
          requestId,
          responseCode: 403,
          responseHeaders: corsHeaders,
          body: Buffer.from(errBody, "utf8").toString("base64"),
        },
        sessionId
      )
      .catch(() => {});
  });
}

function assertNoUnexpectedErrors(client, eventStart, contextLabel, allowHttp403 = false) {
  const unexpected = client.events.slice(eventStart).filter((e) => {
    if (e.method === "Runtime.exceptionThrown") return true;
    if (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error") return true;
    if (e.method === "Log.entryAdded" && e.params?.entry?.level === "error") {
      if (allowHttp403 && String(e.params?.entry?.text || "").includes("403")) return false;
      return true;
    }
    return false;
  });
  assert.equal(unexpected.length, 0, `Unexpected browser errors (${contextLabel}): ${JSON.stringify(unexpected)}`);
}

async function runLiveAndCacheCheck(client, width, height) {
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

  const mockState = { mode: "live", calls: 0 };
  const detachMock = await attachGitHubMock(client, sessionId, mockState);

  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await client.waitFor(
    `Boolean(document.querySelector('#coding-stats [role="img"]')?.children.length >= 365 && document.querySelector('#coding-stats article')?.innerText.includes('LIVE'))`,
    sessionId
  );

  assertNoUnexpectedErrors(client, eventStart, `live-${width}`);
  assert.ok(mockState.calls >= 2, `Expected live GitHub + heatmap fetches, got ${mockState.calls}`);

  const domLive = await client.evalJS(
    `(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const statsSec = document.getElementById('coding-stats');
      const cards = Array.from(statsSec.querySelectorAll('article')).map((art) => {
        const headingId = art.getAttribute('aria-labelledby');
        return {
          headingId,
          hasHeading: Boolean(headingId && document.getElementById(headingId)),
          text: art.innerText,
        };
      });
      const ghLiveRegion = statsSec.querySelector('article [aria-live="polite"]')?.textContent?.trim() || '';
      const heatmapImg = statsSec.querySelector('[role="img"][aria-label*="heatmap"]');
      const leetList = statsSec.querySelector('ul[aria-label="LeetCode core problem-solving areas"]');

      const achSec = document.getElementById('achievements');
      const achCards = Array.from(achSec.querySelectorAll('article')).map((art) => {
        const headingId = art.getAttribute('aria-labelledby');
        const heading = headingId ? document.getElementById(headingId) : null;
        const badge = art.querySelector('span');
        return {
          hasHeading: Boolean(heading),
          title: heading?.textContent?.trim() || '',
          badgeBg: badge ? getComputedStyle(badge).backgroundColor : '',
        };
      });

      const heroGroup = document.querySelector('[role="group"][aria-label="Primary hero actions"]');
      const resumeLink = heroGroup?.querySelector('a[href*="Ayush_Shukla_Resume.pdf"]');
      return {
        overflowX,
        cardCount: cards.length,
        cardsValid: cards.every((c) => c.hasHeading),
        ghStatusLive: cards[0]?.text.includes('LIVE') || false,
        ghReposLive: cards[0]?.text.includes('13') || false,
        ghLiveRegion,
        heatmapCells: heatmapImg ? heatmapImg.children.length : 0,
        leetItems: leetList ? leetList.children.length : 0,
        codechefValid: Boolean(cards[2]?.text.includes('200+') && cards[2]?.text.includes('Bronze Badge')),
        achCount: achCards.length,
        achCardsValid: achCards.every((a) => a.hasHeading),
        hackxBg: achCards.find((a) => a.title.includes('HACKX'))?.badgeBg || '',
        hasProfileCache: Boolean(sessionStorage.getItem('portfolio_gh_cache_v1_profile')),
        hasHeatmapCache: Boolean(sessionStorage.getItem('portfolio_gh_cache_v1_heatmap')),
        heroGroupLinks: heroGroup ? heroGroup.querySelectorAll('a').length : 0,
        resumeHref: resumeLink?.getAttribute('href') || '',
      };
    })()`,
    sessionId
  );

  assert.equal(domLive.overflowX, false, `Horizontal overflow at ${width}px`);
  assert.equal(domLive.cardCount, 3);
  assert.equal(domLive.cardsValid, true);
  assert.equal(domLive.ghStatusLive, true);
  assert.equal(domLive.ghReposLive, true);
  assert.equal(domLive.ghLiveRegion, "GitHub live stats loaded: 13 public repositories.");
  assert.ok(domLive.heatmapCells >= 365, `Expected >= 365 heatmap cells, got ${domLive.heatmapCells}`);
  assert.equal(domLive.leetItems, 3);
  assert.equal(domLive.codechefValid, true);
  assert.equal(domLive.achCount, 9);
  assert.equal(domLive.achCardsValid, true);
  assert.notEqual(domLive.hackxBg, "rgb(255, 255, 255)", "HACKX badge must not be white");
  assert.notEqual(domLive.hackxBg, "rgba(0, 0, 0, 0)", "HACKX badge must have visible background");
  assert.equal(domLive.hasProfileCache, true);
  assert.equal(domLive.hasHeatmapCache, true);
  assert.equal(domLive.heroGroupLinks, 3);
  assert.equal(domLive.resumeHref, "/Assets/Resume/Ayush_Shukla_Resume.pdf");

  let desktopDetails = null;
  if (width === 1440) {
    // Verify second navigation uses sessionStorage cache with 0 API calls even when API blocks
    mockState.mode = "rate_limit";
    const callsBeforeReload = mockState.calls;
    await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
    await client.waitFor(
      `Boolean(document.querySelector('#coding-stats [role="img"]')?.children.length >= 365 && document.querySelector('#coding-stats article')?.innerText.includes('LIVE'))`,
      sessionId
    );
    const callsAfterReload = mockState.calls;
    const cachedCheck = await client.evalJS(
      `({
        badge: document.querySelector('#coding-stats article')?.innerText.includes('LIVE') || false,
        heatmapCells: document.querySelector('#coding-stats [role="img"]')?.children.length || 0,
      })`,
      sessionId
    );
    assert.equal(callsAfterReload, callsBeforeReload, "Reload within 5min TTL must hit sessionStorage cache without API fetches");
    assert.equal(cachedCheck.badge, true);
    assert.ok(cachedCheck.heatmapCells >= 365);

    // Trigger Download Resume click without navigating away and verify live announcement
    await client.evalJS(
      `(() => {
        const link = document.querySelector('[role="group"][aria-label="Primary hero actions"] a[download]');
        if (link) {
          link.addEventListener('click', (e) => e.preventDefault(), { once: true });
          link.click();
        }
      })()`,
      sessionId
    );
    await new Promise((r) => setTimeout(r, 120));
    const resumeLiveText = await client.evalJS(
      `document.querySelector('[role="group"][aria-label="Primary hero actions"] [aria-live="polite"]')?.textContent?.trim() || ''`,
      sessionId
    );
    assert.equal(resumeLiveText, "Ayush Shukla Resume PDF download started.");

    // Verify resume PDF serves HTTP 200 and starts with %PDF-
    const resumeRes = await fetch(`http://127.0.0.1:${HTTP_PORT}${domLive.resumeHref}`);
    assert.equal(resumeRes.status, 200, "Resume PDF must return HTTP 200");
    const pdfPrefix = Buffer.from(await resumeRes.arrayBuffer()).subarray(0, 5).toString("ascii");
    assert.ok(pdfPrefix.startsWith("%PDF-"), `Expected %PDF- header, got ${pdfPrefix}`);

    // Run axe-core WCAG 2A/2AA/best-practice checks on #achievements and #coding-stats
    let axeViolations = 0;
    if (fs.existsSync(AXE_PATH)) {
      const axeJs = fs.readFileSync(AXE_PATH, "utf8");
      await client.send("Runtime.evaluate", { expression: axeJs }, sessionId);
      const axeRes = await client.evalJS(
        `(async () => {
          const a = await axe.run(document.getElementById('achievements'), {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] },
            rules: { 'color-contrast': { enabled: false } }
          });
          const c = await axe.run(document.getElementById('coding-stats'), {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] },
            rules: { 'color-contrast': { enabled: false } }
          });
          return {
            achViolations: a.violations.length,
            statsViolations: c.violations.length,
          };
        })()`,
        sessionId
      );
      axeViolations = axeRes.achViolations + axeRes.statsViolations;
      assert.equal(axeViolations, 0, `Unexpected axe violations: ${JSON.stringify(axeRes)}`);
    }

    desktopDetails = {
      cacheHitZeroFetches: callsAfterReload === callsBeforeReload,
      resumeLiveText,
      pdfHeaderOk: true,
      axeViolations,
    };
  }

  detachMock();
  await client.send("Target.disposeBrowserContext", { browserContextId });
  return {
    width,
    achCount: domLive.achCount,
    hackxBg: domLive.hackxBg,
    heatmapCells: domLive.heatmapCells,
    ...(desktopDetails ? { desktopDetails } : {}),
  };
}

async function runFallbackCheck(client) {
  const { browserContextId } = await client.send("Target.createBrowserContext");
  const { targetId } = await client.send("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId } = await client.send("Target.attachToTarget", { targetId, flatten: true });
  await client.send("Page.enable", {}, sessionId);
  await client.send("Runtime.enable", {}, sessionId);
  await client.send("Log.enable", {}, sessionId);
  await client.send(
    "Emulation.setDeviceMetricsOverride",
    { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
    sessionId
  );

  const mockState = { mode: "rate_limit", calls: 0 };
  const detachMock = await attachGitHubMock(client, sessionId, mockState);

  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await client.waitFor(
    `Boolean(document.querySelector('#coding-stats [role="status"][aria-live="polite"]')?.textContent?.includes('Active repositories'))`,
    sessionId
  );

  assertNoUnexpectedErrors(client, eventStart, "fallback-403", true);
  assert.ok(mockState.calls >= 2, `Expected failed API calls to trigger fallback, got ${mockState.calls}`);

  const fallback = await client.evalJS(
    `(() => {
      const ghCard = document.querySelector('#coding-stats article');
      const liveText = ghCard?.querySelector('[aria-live="polite"]')?.textContent?.trim() || '';
      const heatmapStatusText = ghCard?.querySelector('[role="status"][aria-live="polite"]')?.textContent?.trim() || '';
      const cardText = ghCard?.innerText || '';
      return {
        isSnapshot: cardText.includes('SNAPSHOT'),
        hasFallbackRepos: cardText.includes('13+'),
        hasFallbackFollowers: cardText.includes('Active'),
        liveText,
        heatmapStatusText,
      };
    })()`,
    sessionId
  );

  assert.equal(fallback.isSnapshot, true);
  assert.equal(fallback.hasFallbackRepos, true);
  assert.equal(fallback.hasFallbackFollowers, true);
  assert.equal(fallback.liveText, "Showing verified GitHub fallback snapshot: 13+ public repositories.");
  assert.equal(fallback.heatmapStatusText, "Active repositories across MERN, TypeScript, and Python ML.");

  detachMock();
  await client.send("Target.disposeBrowserContext", { browserContextId });
  return fallback;
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("Missing out/ directory. Run `npm run build` first.");
  }
  const browser = findBrowser();
  const server = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-day5-"));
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
      v375: await runLiveAndCacheCheck(client, 375, 812),
      v1440: await runLiveAndCacheCheck(client, 1440, 900),
      rateLimitFallback: await runFallbackCheck(client),
    };
    console.log("DAY5_VERIFY_OK:", JSON.stringify(summary));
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
  console.error("DAY5_VERIFY_FAILED:", err);
  process.exit(1);
});
