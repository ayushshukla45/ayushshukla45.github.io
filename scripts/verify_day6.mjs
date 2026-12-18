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
const CDP_PORT = 9241;
const HTTP_PORT = 3099;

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

async function attachExternalMocks(client, sessionId, web3State) {
  await client.send(
    "Fetch.enable",
    {
      patterns: [
        { urlPattern: "https://api.web3forms.com/*" },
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
      { name: "Access-Control-Allow-Methods", value: "GET, POST, OPTIONS" },
      { name: "Content-Type", value: "application/json" },
    ];

    if (method === "OPTIONS") {
      client
        .send("Fetch.fulfillRequest", { requestId, responseCode: 204, responseHeaders: corsHeaders }, sessionId)
        .catch(() => {});
      return;
    }

    if (url.startsWith("https://api.web3forms.com/")) {
      web3State.calls += 1;
      web3State.lastBody = request?.postData || "";
      const ok = web3State.mode === "success";
      const payload = ok
        ? { success: true, message: "Submitted" }
        : { success: false, message: "Temporary delivery failure" };
      client
        .send(
          "Fetch.fulfillRequest",
          {
            requestId,
            responseCode: ok ? 200 : 500,
            responseHeaders: corsHeaders,
            body: Buffer.from(JSON.stringify(payload), "utf8").toString("base64"),
          },
          sessionId
        )
        .catch(() => {});
      return;
    }

    // Stub GitHub endpoints cleanly so unrelated external calls stay fast and offline
    const stubBody = url.includes("api.github.com")
      ? { public_repos: 13, followers: 4, created_at: "2024-08-01T00:00:00Z" }
      : { contributions: [] };
    client
      .send(
        "Fetch.fulfillRequest",
        {
          requestId,
          responseCode: 200,
          responseHeaders: corsHeaders,
          body: Buffer.from(JSON.stringify(stubBody), "utf8").toString("base64"),
        },
        sessionId
      )
      .catch(() => {});
  });
}

function assertNoUnexpectedErrors(client, eventStart, label, allow500 = false) {
  const unexpected = client.events.slice(eventStart).filter((e) => {
    if (e.method === "Runtime.exceptionThrown") return true;
    if (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error") return true;
    if (e.method === "Log.entryAdded" && e.params?.entry?.level === "error") {
      if (allow500 && String(e.params?.entry?.text || "").includes("500")) return false;
      return true;
    }
    return false;
  });
  assert.equal(unexpected.length, 0, `Unexpected browser errors (${label}): ${JSON.stringify(unexpected)}`);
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

  const web3State = { mode: "success", calls: 0, lastBody: "" };
  const detachMocks = await attachExternalMocks(client, sessionId, web3State);

  const eventStart = client.events.length;
  await client.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/` }, sessionId);
  await client.waitFor(`Boolean(window.PortfolioSearch && window.PortfolioGuide && document.getElementById('contact-form'))`, sessionId);
  await new Promise((r) => setTimeout(r, 300));

  const baseChecks = await client.evalJS(
    `(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const footer = document.querySelector('footer[aria-label="Site footer"]');
      const footerNav = footer?.querySelector('nav[aria-labelledby="footer-nav-heading"]');
      const profileLinks = Array.from(footer?.querySelectorAll('[aria-labelledby="footer-profiles-heading"] a') || []);
      const honeypot = document.querySelector('#contact-form input[name="botcheck"]');
      const copyBtn = document.getElementById('contact-copy-email-btn');
      return {
        overflowX,
        hasFooterNav: Boolean(footer && footerNav),
        profileLinksValid: profileLinks.length === 5 && profileLinks.every((a) => {
          const label = a.getAttribute('aria-label') || '';
          const text = a.querySelector('span')?.textContent?.trim() || '';
          return label.startsWith(text) && (a.href.startsWith('mailto:') || a.getAttribute('rel') === 'noopener noreferrer');
        }),
        honeypotValid: Boolean(honeypot && honeypot.getAttribute('aria-hidden') === 'true' && honeypot.tabIndex === -1),
        copyLabel: copyBtn?.getAttribute('aria-label') || '',
      };
    })()`,
    sessionId
  );

  assert.equal(baseChecks.overflowX, false, `Horizontal overflow at ${width}px`);
  assert.equal(baseChecks.hasFooterNav, true);
  assert.equal(baseChecks.profileLinksValid, true);
  assert.equal(baseChecks.honeypotValid, true);
  assert.equal(baseChecks.copyLabel, "Copy urayushshukla@gmail.com");

  let desktopDetails = null;
  if (width === 1440) {
    // 1. Scroll progress bar check
    await client.evalJS(`window.scrollTo(0, document.documentElement.scrollHeight - window.innerHeight)`, sessionId);
    await new Promise((r) => setTimeout(r, 150));
    const progressWidth = await client.evalJS(`parseFloat(document.getElementById('progressBar')?.style.width || '0')`, sessionId);
    assert.ok(progressWidth >= 85, `Expected progressBar width >= 85% at bottom, got ${progressWidth}%`);

    // 2. Contact form validation error + focus + honeypot + Web3Forms success & failure fallback
    await client.evalJS(`document.getElementById('contact-submit-btn').click()`, sessionId);
    await new Promise((r) => setTimeout(r, 100));
    const invalidState = await client.evalJS(
      `({
        focusedId: document.activeElement?.id || '',
        alertText: document.getElementById('contact-error-alert')?.textContent || '',
        ariaInvalid: document.getElementById('contact-name')?.getAttribute('aria-invalid') || '',
      })`,
      sessionId
    );
    assert.equal(invalidState.focusedId, "contact-name");
    assert.ok(invalidState.alertText.includes("name or company"));
    assert.equal(invalidState.ariaInvalid, "true");

    // Helper inside page to update React controlled fields
    const fillValidForm = `(() => {
      const setVal = (el, val) => {
        const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, val);
        el.dispatchEvent(new Event('input', { bubbles: true }));
      };
      setVal(document.getElementById('contact-name'), 'Recruiter Test');
      setVal(document.getElementById('contact-email'), 'recruiter@example.com');
      setVal(document.getElementById('contact-message'), 'Interested in discussing software engineering roles.');
    })()`;

    // Trigger honeypot checkbox via click -> should block submit before fetch
    await client.evalJS(
      `(() => {
        ${fillValidForm};
        document.querySelector('#contact-form input[name="botcheck"]').click();
        document.getElementById('contact-submit-btn').click();
      })()`,
      sessionId
    );
    await new Promise((r) => setTimeout(r, 120));
    assert.equal(web3State.calls, 0, "Checked honeypot must prevent Web3Forms fetch");

    // Uncheck honeypot and verify Web3Forms 200 success submission
    web3State.mode = "success";
    await client.evalJS(
      `(() => {
        document.querySelector('#contact-form input[name="botcheck"]').click();
        document.getElementById('contact-submit-btn').click();
      })()`,
      sessionId
    );
    await client.waitFor(`Boolean(document.getElementById('contact-status-box')?.textContent?.includes('Message delivered'))`, sessionId);
    assert.equal(web3State.calls, 1);
    const postedJson = JSON.parse(web3State.lastBody);
    assert.equal(postedJson.botcheck, "");
    const statusBoxMeta = await client.evalJS(
      `({
        role: document.getElementById('contact-status-box')?.getAttribute('role'),
        live: document.getElementById('contact-status-box')?.getAttribute('aria-live'),
        nameVal: document.getElementById('contact-name')?.value,
      })`,
      sessionId
    );
    assert.equal(statusBoxMeta.role, "status");
    assert.equal(statusBoxMeta.live, "polite");
    assert.equal(statusBoxMeta.nameVal, "");

    // Verify Web3Forms 500 error fallback copy button
    web3State.mode = "fail";
    await client.evalJS(
      `(() => {
        ${fillValidForm};
        document.getElementById('contact-submit-btn').click();
      })()`,
      sessionId
    );
    await client.waitFor(`Boolean(document.getElementById('contact-fallback-copy-btn'))`, sessionId);
    const failAlert = await client.evalJS(`document.getElementById('contact-error-alert')?.innerText || ''`, sessionId);
    assert.ok(failAlert.includes("Temporary delivery failure"));

    // 3. Search widget focus trap, combobox/listbox ARIA & focus return
    await client.evalJS(
      `(() => {
        const trigger = document.getElementById('search-trigger-btn');
        trigger.focus();
        trigger.click();
      })()`,
      sessionId
    );
    await client.waitFor(`document.getElementById('site-search-overlay')?.classList.contains('open')`, sessionId);
    await new Promise((r) => setTimeout(r, 90));

    await client.evalJS(
      `(() => {
        const inp = document.getElementById('site-search-input');
        inp.value = 'Rentie';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      })()`,
      sessionId
    );
    await new Promise((r) => setTimeout(r, 100));
    await client.pressKey(sessionId, "ArrowDown", "ArrowDown", 40);
    await new Promise((r) => setTimeout(r, 60));

    const searchAria = await client.evalJS(
      `(() => {
        const trigger = document.getElementById('search-trigger-btn');
        const inp = document.getElementById('site-search-input');
        const results = document.getElementById('site-search-results');
        const opt0 = document.getElementById('search-result-0');
        return {
          triggerExpanded: trigger?.getAttribute('aria-expanded'),
          inpRole: inp?.getAttribute('role'),
          inpControls: inp?.getAttribute('aria-controls'),
          inpExpanded: inp?.getAttribute('aria-expanded'),
          activeDesc: inp?.getAttribute('aria-activedescendant'),
          listboxRole: results?.getAttribute('role'),
          opt0Role: opt0?.getAttribute('role'),
          opt0Selected: opt0?.getAttribute('aria-selected'),
          liveText: document.getElementById('site-search-live')?.textContent || '',
        };
      })()`,
      sessionId
    );
    assert.equal(searchAria.triggerExpanded, "true");
    assert.equal(searchAria.inpRole, "combobox");
    assert.equal(searchAria.inpControls, "site-search-results");
    assert.equal(searchAria.inpExpanded, "true");
    assert.equal(searchAria.activeDesc, "search-result-0");
    assert.equal(searchAria.listboxRole, "listbox");
    assert.equal(searchAria.opt0Role, "option");
    assert.equal(searchAria.opt0Selected, "true");
    assert.ok(searchAria.liveText.includes("available."));

    // Shift+Tab from input traps focus inside #site-search-panel
    await client.pressKey(sessionId, "Tab", "Tab", 9, 8);
    await new Promise((r) => setTimeout(r, 60));
    const trappedInside = await client.evalJS(
      `Boolean(document.getElementById('site-search-panel')?.contains(document.activeElement) && document.activeElement.id !== 'site-search-input')`,
      sessionId
    );
    assert.equal(trappedInside, true, "Shift+Tab must wrap inside #site-search-panel");

    // Escape closes Search and restores focus to #search-trigger-btn
    await client.pressKey(sessionId, "Escape", "Escape", 27);
    await new Promise((r) => setTimeout(r, 60));
    const afterSearchEsc = await client.evalJS(
      `({
        isOpen: document.getElementById('site-search-overlay')?.classList.contains('open'),
        triggerExpanded: document.getElementById('search-trigger-btn')?.getAttribute('aria-expanded'),
        focusedId: document.activeElement?.id || '',
      })`,
      sessionId
    );
    assert.equal(afterSearchEsc.isOpen, false);
    assert.equal(afterSearchEsc.triggerExpanded, "false");
    assert.equal(afterSearchEsc.focusedId, "search-trigger-btn");

    // 4. Assistant widget open, query, Escape close & focus restoration
    await client.evalJS(
      `(() => {
        const trigger = document.getElementById('assistant-trigger-btn');
        trigger.focus();
        trigger.click();
      })()`,
      sessionId
    );
    await client.waitFor(`document.getElementById('assistant-panel')?.classList.contains('open')`, sessionId);
    await new Promise((r) => setTimeout(r, 120));

    await client.evalJS(
      `(() => {
        const inp = document.getElementById('assistant-input');
        inp.value = 'tech stack';
      })()`,
      sessionId
    );
    await client.evalJS(`document.getElementById('assistant-send').click()`, sessionId);
    await new Promise((r) => setTimeout(r, 80));

    const assistantOpenState = await client.evalJS(
      `({
        triggerExpanded: document.getElementById('assistant-trigger-btn')?.getAttribute('aria-expanded'),
        panelHidden: document.getElementById('assistant-panel')?.getAttribute('aria-hidden'),
        logRole: document.getElementById('assistant-messages')?.getAttribute('role'),
        logLive: document.getElementById('assistant-messages')?.getAttribute('aria-live'),
        hasSkillsReply: document.getElementById('assistant-messages')?.innerText.includes('Scikit-learn') || false,
      })`,
      sessionId
    );
    assert.equal(assistantOpenState.triggerExpanded, "true");
    assert.equal(assistantOpenState.panelHidden, "false");
    assert.equal(assistantOpenState.logRole, "log");
    assert.equal(assistantOpenState.logLive, "polite");
    assert.equal(assistantOpenState.hasSkillsReply, true);

    await client.pressKey(sessionId, "Escape", "Escape", 27);
    await new Promise((r) => setTimeout(r, 60));
    const afterAssistantEsc = await client.evalJS(
      `({
        isOpen: document.getElementById('assistant-panel')?.classList.contains('open'),
        panelHidden: document.getElementById('assistant-panel')?.getAttribute('aria-hidden'),
        triggerExpanded: document.getElementById('assistant-trigger-btn')?.getAttribute('aria-expanded'),
        focusedId: document.activeElement?.id || '',
      })`,
      sessionId
    );
    assert.equal(afterAssistantEsc.isOpen, false);
    assert.equal(afterAssistantEsc.panelHidden, "true");
    assert.equal(afterAssistantEsc.triggerExpanded, "false");
    assert.equal(afterAssistantEsc.focusedId, "assistant-trigger-btn");

    // 5. axe-core audit on #contact and footer
    let axeViolations = 0;
    if (fs.existsSync(AXE_PATH)) {
      const axeJs = fs.readFileSync(AXE_PATH, "utf8");
      await client.send("Runtime.evaluate", { expression: axeJs }, sessionId);
      const axeRes = await client.evalJS(
        `(async () => {
          const contactAxe = await axe.run(document.getElementById('contact'), {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] },
            rules: { 'color-contrast': { enabled: false } }
          });
          const footerAxe = await axe.run(document.querySelector('footer[aria-label="Site footer"]'), {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] },
            rules: { 'color-contrast': { enabled: false } }
          });
          return {
            contact: contactAxe.violations.length,
            footer: footerAxe.violations.length,
          };
        })()`,
        sessionId
      );
      axeViolations = axeRes.contact + axeRes.footer;
      assert.equal(axeViolations, 0, `Unexpected axe violations: ${JSON.stringify(axeRes)}`);
    }

    desktopDetails = {
      progressWidth,
      honeypotBlockedFetch: true,
      web3FormsDelivered: true,
      searchFocusTrapAndRestore: true,
      assistantEscapeRestore: true,
      axeViolations,
    };
  }

  assertNoUnexpectedErrors(client, eventStart, `viewport-${width}`, width === 1440);
  detachMocks();
  await client.send("Target.disposeBrowserContext", { browserContextId });
  return { width, ...baseChecks, ...(desktopDetails ? { desktopDetails } : {}) };
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("Missing out/ directory. Run `npm run build` first.");
  }
  const browser = findBrowser();
  const server = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-day6-"));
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
      v375: await runViewportChecks(client, 375, 812),
      v1440: await runViewportChecks(client, 1440, 900),
    };
    console.log("DAY6_VERIFY_OK:", JSON.stringify(summary));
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
  console.error("DAY6_VERIFY_FAILED:", err);
  process.exit(1);
});
