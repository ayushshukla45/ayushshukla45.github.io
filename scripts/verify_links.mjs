import assert from "node:assert/strict";
import {
  ADDITIONAL_PROJECTS,
  CODING_PROFILES,
  FEATURED_PROJECTS,
  PROFILE,
} from "../app/data/portfolio.js";

const REQUEST_TIMEOUT_MS = 10000;
const BOT_PROTECTED_HOSTS = new Set([
  "www.linkedin.com",
  "linkedin.com",
  "leetcode.com",
  "www.codechef.com",
]);

function collectExternalUrls() {
  const urls = new Map();
  const add = (url, source) => {
    if (!url || !url.startsWith("https://")) return;
    if (!urls.has(url)) urls.set(url, []);
    urls.get(url).push(source);
  };

  for (const s of PROFILE.socials) add(s.url, `PROFILE.socials:${s.name}`);
  for (const p of [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS]) {
    add(p.github, `project:${p.id}:github`);
    add(p.demo, `project:${p.id}:demo`);
  }
  for (const [k, v] of Object.entries(CODING_PROFILES)) {
    add(v.url, `CODING_PROFILES.${k}`);
  }
  add(
    "https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css",
    "layout:remixicon"
  );
  return urls;
}

async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    Accept: "text/html,application/xhtml+xml,text/css,*/*;q=0.8",
  };
  try {
    let currentUrl = url;
    let res;
    for (let hop = 0; hop <= 5; hop++) {
      res = await fetch(currentUrl, {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers,
      });
      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get("location") || "";
        if (location.startsWith("https://share.streamlit.io/-/auth/")) {
          return {
            url,
            status: res.status,
            ok: true,
            classification: "streamlit_auth_redirect",
            location,
          };
        }
        if (!location) break;
        currentUrl = new URL(location, currentUrl).toString();
        continue;
      }
      break;
    }

    const host = new URL(currentUrl).hostname;
    const isOk = res.status >= 200 && res.status < 400;
    const isBotWall =
      BOT_PROTECTED_HOSTS.has(host) &&
      (res.status === 403 || res.status === 999);
    return {
      url,
      status: res.status,
      ok: isOk || isBotWall,
      classification: isOk ? "ok" : isBotWall ? "bot_protected" : "failed",
    };
  } catch (err) {
    return {
      url,
      status: 0,
      ok: false,
      classification: "network_error",
      error: err?.message || String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const urlMap = collectExternalUrls();
  const entries = Array.from(urlMap.entries());
  const results = await Promise.all(
    entries.map(async ([url, sources]) => ({
      ...(await checkUrl(url)),
      sources,
    }))
  );

  const failures = results.filter((r) => !r.ok);
  console.log(
    "LINKS_AUDIT:",
    JSON.stringify(
      results.map(({ url, status, classification }) => ({
        url,
        status,
        classification,
      }))
    )
  );
  assert.equal(
    failures.length,
    0,
    `Broken external links found: ${JSON.stringify(failures, null, 2)}`
  );
  console.log(`LINKS_VERIFY_OK: checked=${results.length}, failures=0`);
}

main().catch((err) => {
  console.error("LINKS_VERIFY_FAILED:", err);
  process.exit(1);
});
