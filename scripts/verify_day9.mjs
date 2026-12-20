import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const OUT_DIR = path.resolve("out");
const CDP_PORT = 9245;
const HTTP_PORT = 3103;

const SECRET_PATTERNS = [
  { name: "Stripe live key", re: /\bsk_live_[0-9a-zA-Z]{16,}/ },
  { name: "GitHub classic token", re: /\bghp_[0-9a-zA-Z]{20,}/ },
  { name: "GitHub fine-grained PAT", re: /\bgithub_pat_[0-9a-zA-Z_]{20,}/ },
  { name: "AWS Access Key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "Private key block", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: "Slack token", re: /\bxox[baprs]-[0-9a-zA-Z-]{10,}/ },
];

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

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

function runStaticArtifactSecurityAudit() {
  const files = walkFiles(OUT_DIR);
  const mapFiles = files.filter((f) => f.endsWith(".map"));
  assert.equal(mapFiles.length, 0, `Source maps must not ship in out/: ${mapFiles.join(", ")}`);

  const textFiles = files.filter((f) => f.endsWith(".html") || f.endsWith(".js"));
  assert.ok(textFiles.length > 0, "Expected exported HTML/JS files in out/");

  for (const file of textFiles) {
    const content = fs.readFileSync(file, "utf8");
    for (const pat of SECRET_PATTERNS) {
      assert.equal(pat.re.test(content), false, `Potential secret (${pat.name}) detected in ${file}`);
    }
  }

  const indexHtml = fs.readFileSync(path.join(OUT_DIR, "index.html"), "utf8");
  assert.equal(/\banik\b/i.test(indexHtml), false, "Found legacy owner reference in out/index.html");
  assert.equal(indexHtml.includes("cv2.pdf"), false, "Found legacy cv2.pdf reference in out/index.html");

  for (const widgetFile of [
    "public/js/search-widget.js",
    "public/js/assistant-widget.js",
    "public/js/onboarding-hints.js",
  ]) {
    const txt = fs.readFileSync(path.resolve(widgetFile), "utf8");
    assert.equal(/\banik\b/i.test(txt), false, `Found legacy owner reference in ${widgetFile}`);
  }

  // Ensure .env.local is gitignored and untracked
  const trackedEnv = execFileSync("git", ["ls-files", ".env.local"], { encoding: "utf8" }).trim();
  assert.equal(trackedEnv, "", ".env.local must never be tracked in Git");
  execFileSync("git", ["check-ignore", "-q", ".env.local"]);

  return { scannedFiles: textFiles.length, mapFiles: 0, secretsFound: 0 };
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

async function runBrowserSecurityChecks(client) {
  const { browserContextId } = await client.send("Target.createBrowserContext");
  const { targetId } = await client.send("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId } = await client.send("Target.attachToTarget", { targetId, flatten: true });
  await client.send("Page.enable", {}, sessionId);
  await client.send("Runtime.enable", {}, sessionId);
  await client.send("Network.enable", {}, sessionId);
  await client.send("Log.enable", {}, sessionId);
  await client.send(
    "Emulation.setDeviceMetricsOverride",
    { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
    sessionId
  );

  const detachStub = await attachGitHubStub(client, sessionId);
  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await client.waitFor(
    `Boolean(document.readyState === 'complete' && window.PortfolioSearch && window.PortfolioGuide)`,
    sessionId
  );
  await new Promise((r) => setTimeout(r, 200));

  const localHttpErrors = client.events.slice(eventStart).filter(
    (e) =>
      e.method === "Network.responseReceived" &&
      String(e.params?.response?.url || "").startsWith(`http://127.0.0.1:${HTTP_PORT}`) &&
      e.params?.response?.status >= 400
  );
  assert.equal(localHttpErrors.length, 0, `Local HTTP >= 400 errors: ${JSON.stringify(localHttpErrors)}`);

  const domAudit = await client.evalJS(
    `(() => {
      const blankLinks = Array.from(document.querySelectorAll('a[target="_blank"]'));
      const unsafeBlankLinks = blankLinks
        .filter((a) => {
          const rel = (a.getAttribute('rel') || '').split(/\\s+/);
          return !rel.includes('noopener') || !rel.includes('noreferrer');
        })
        .map((a) => a.href);

      const hashLinks = Array.from(document.querySelectorAll('a[href^="#"]'));
      const brokenHashes = hashLinks
        .map((a) => a.getAttribute('href'))
        .filter((href) => {
          const id = href.slice(1);
          return id && !document.getElementById(id);
        });

      return {
        blankLinkCount: blankLinks.length,
        unsafeBlankLinks,
        hashLinkCount: hashLinks.length,
        brokenHashes,
      };
    })()`,
    sessionId
  );

  assert.ok(domAudit.blankLinkCount > 0);
  assert.deepEqual(domAudit.unsafeBlankLinks, []);
  assert.ok(domAudit.hashLinkCount > 0);
  assert.deepEqual(domAudit.brokenHashes, []);

  // Verify Search widget XSS escaping & entity preservation
  await client.evalJS(
    `(() => {
      window.PortfolioSearch.open();
      const inp = document.getElementById('site-search-input');
      inp.value = '<img src=x onerror="window.__xss=1">';
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    })()`,
    sessionId
  );
  await new Promise((r) => setTimeout(r, 100));
  const xssRes = await client.evalJS(
    `({
      xssTriggered: Boolean(window.__xss),
      injectedImgs: document.querySelectorAll('#site-search-results img').length,
      emptyText: document.getElementById('site-search-empty')?.textContent || '',
    })`,
    sessionId
  );
  assert.equal(xssRes.xssTriggered, false);
  assert.equal(xssRes.injectedImgs, 0);
  assert.ok(xssRes.emptyText.includes('<img src=x onerror="window.__xss=1">'));

  // Verify entity preservation when highlighting matches containing "a" alongside "&"
  await client.evalJS(
    `(() => {
      const inp = document.getElementById('site-search-input');
      inp.value = 'a';
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    })()`,
    sessionId
  );
  await new Promise((r) => setTimeout(r, 100));
  const entityCheck = await client.evalJS(
    `({
      resultCount: document.querySelectorAll('#site-search-results .search-result-item').length,
      hasRawEntityLeak: Array.from(document.querySelectorAll('#site-search-results .search-result-item')).some(
        (n) => n.textContent.includes('&amp;') || n.textContent.includes('<mark>')
      ),
    })`,
    sessionId
  );
  assert.ok(entityCheck.resultCount > 0);
  assert.equal(entityCheck.hasRawEntityLeak, false);
  await client.evalJS(`window.PortfolioSearch.close()`, sessionId);

  // Verify Assistant Resume chip calls window.open with noopener,noreferrer
  await client.evalJS(
    `(() => {
      window.__openCalls = [];
      window.open = (url, target, features) => {
        window.__openCalls.push({ url, target, features });
        return null;
      };
      window.PortfolioGuide.open();
      const resumeChip = Array.from(document.querySelectorAll('.assistant-chip')).find((c) => c.textContent === 'Resume');
      resumeChip?.click();
    })()`,
    sessionId
  );
  await new Promise((r) => setTimeout(r, 80));
  await client.evalJS(
    `(() => {
      const dlChip = Array.from(document.querySelectorAll('.assistant-chip')).find((c) => c.textContent === 'Download Resume PDF');
      dlChip?.click();
    })()`,
    sessionId
  );
  const openCalls = await client.evalJS(`window.__openCalls`, sessionId);
  assert.equal(openCalls.length, 1);
  assert.equal(openCalls[0].url, "/Assets/Resume/Ayush_Shukla_Resume.pdf");
  assert.equal(openCalls[0].target, "_blank");
  assert.ok(openCalls[0].features?.includes("noopener") && openCalls[0].features?.includes("noreferrer"));

  detachStub();
  await client.send("Target.disposeBrowserContext", { browserContextId });
  return {
    blankLinkCount: domAudit.blankLinkCount,
    hashLinkCount: domAudit.hashLinkCount,
    searchXssBlocked: true,
    entityHighlightClean: true,
    assistantWindowOpenHardened: true,
  };
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("Missing out/ directory. Run `npm run build` first.");
  }
  const staticSummary = runStaticArtifactSecurityAudit();
  const browser = findBrowser();
  const server = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-day9-"));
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

    const browserSummary = await runBrowserSecurityChecks(client);
    console.log("DAY9_VERIFY_OK:", JSON.stringify({ staticSummary, browserSummary }));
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
  console.error("DAY9_VERIFY_FAILED:", err);
  process.exit(1);
});
