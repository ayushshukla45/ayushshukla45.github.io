"use client";

import { useEffect, useState } from "react";
import { CODING_PROFILES } from "../data/portfolio";

const GH_LEVELS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const FETCH_TIMEOUT_MS = 7000;
const CACHE_TTL_MS = 5 * 60 * 1000;
const CACHE_KEY_PREFIX = "portfolio_gh_cache_v1_";

function readCache(key) {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.ts !== "number") return null;
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    window.sessionStorage.setItem(
      CACHE_KEY_PREFIX + key,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
}

async function fetchJsonWithTimeout(url, options, parentSignal) {
  const timeoutCtrl = new AbortController();
  const onParentAbort = () => timeoutCtrl.abort();
  if (parentSignal) {
    if (parentSignal.aborted) {
      timeoutCtrl.abort();
    } else {
      parentSignal.addEventListener("abort", onParentAbort, { once: true });
    }
  }
  const timer = setTimeout(() => timeoutCtrl.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(url, { ...options, signal: timeoutCtrl.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
    if (parentSignal) {
      parentSignal.removeEventListener("abort", onParentAbort);
    }
  }
}

export default function CodingStatsSection() {
  const [ghStats, setGhStats] = useState({
    repos: CODING_PROFILES.github.fallbackRepos,
    followers: "--",
    joined: "2024",
    status: "loading",
  });
  const [heatmapDays, setHeatmapDays] = useState([]);
  const [heatmapStatus, setHeatmapStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      const cached = readCache("profile");
      if (cached && cached.repos) {
        setGhStats({ ...cached, status: "live" });
        return;
      }

      try {
        const data = await fetchJsonWithTimeout(
          `https://api.github.com/users/${CODING_PROFILES.github.handle}`,
          { headers: { Accept: "application/vnd.github.v3+json" } },
          controller.signal
        );
        if (controller.signal.aborted) return;

        const joined = data.created_at
          ? new Date(data.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
            })
          : "2024";

        const nextStats = {
          repos: String(
            data.public_repos ?? CODING_PROFILES.github.fallbackRepos
          ),
          followers: String(data.followers ?? "0"),
          joined,
        };
        writeCache("profile", nextStats);
        setGhStats({ ...nextStats, status: "live" });
      } catch {
        if (controller.signal.aborted) return;
        setGhStats({
          repos: CODING_PROFILES.github.fallbackRepos,
          followers: "Active",
          joined: "GitHub",
          status: "snapshot",
        });
      }
    }

    async function loadHeatmap() {
      const cached = readCache("heatmap");
      if (Array.isArray(cached) && cached.length > 0) {
        setHeatmapDays(cached);
        setHeatmapStatus("live");
        return;
      }

      try {
        const data = await fetchJsonWithTimeout(
          `https://github-contributions-api.jogruber.de/v4/${CODING_PROFILES.github.handle}?y=last`,
          {},
          controller.signal
        );
        if (controller.signal.aborted) return;
        const days = Array.isArray(data?.contributions)
          ? data.contributions
          : [];
        if (!days.length) throw new Error("empty");
        writeCache("heatmap", days);
        setHeatmapDays(days);
        setHeatmapStatus("live");
      } catch {
        if (controller.signal.aborted) return;
        setHeatmapStatus("unavailable");
      }
    }

    loadGitHub();
    loadHeatmap();

    return () => {
      controller.abort();
    };
  }, []);

  const firstDow = heatmapDays.length
    ? new Date(heatmapDays[0].date + "T00:00:00Z").getUTCDay()
    : 0;
  const weeks = heatmapDays.length
    ? Math.ceil((firstDow + heatmapDays.length) / 7)
    : 0;

  return (
    <section
      id="coding-stats"
      aria-labelledby="coding-stats-heading"
      className="py-16 md:py-20 bg-neo-black text-white border-y-4 border-black relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b-2 border-white pb-4 gap-3">
          <div>
            <p className="font-mono text-xs text-neo-green font-bold uppercase tracking-[0.2em] mb-1">
              {"/// DEVELOPER_PROFILES"}
            </p>
            <h2
              id="coding-stats-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight"
            >
              CODING<span className="text-neo-green">_PROFILES</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-gray-300 border border-white/30 px-3 py-1">
            GitHub Live API + Verified Resume Snapshots
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* GitHub */}
          <article
            aria-labelledby="coding-github-heading"
            className="reveal flex flex-col border-4 border-white/25 p-5 md:p-6 bg-black shadow-[6px_6px_0_0_#33FF57]"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-neo-green border-2 border-white flex items-center justify-center">
                  <i className="ri-github-fill text-xl text-black" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="coding-github-heading"
                    className="text-lg font-black text-white uppercase"
                  >
                    GitHub
                  </h3>
                  <p className="text-xs font-mono text-neo-green">
                    @{CODING_PROFILES.github.handle}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 border border-neo-green text-neo-green">
                {ghStats.status === "live" ? "LIVE" : "SNAPSHOT"}
              </span>
            </div>
            <p className="sr-only" aria-live="polite">
              {ghStats.status === "live"
                ? `GitHub live stats loaded: ${ghStats.repos} public repositories.`
                : ghStats.status === "snapshot"
                  ? `Showing verified GitHub fallback snapshot: ${ghStats.repos} public repositories.`
                  : "Loading GitHub profile statistics."}
            </p>

            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <div className="border-2 border-neo-green/30 bg-neo-black p-3">
                <div className="text-[10px] font-mono text-neo-green uppercase">
                  Repos
                </div>
                <div className="text-white font-black text-xl mt-1">
                  {ghStats.repos}
                </div>
              </div>
              <div className="border-2 border-neo-green/30 bg-neo-black p-3">
                <div className="text-[10px] font-mono text-neo-green uppercase">
                  Followers
                </div>
                <div className="text-white font-black text-xl mt-1">
                  {ghStats.followers}
                </div>
              </div>
              <div className="border-2 border-neo-green/30 bg-neo-black p-3">
                <div className="text-[10px] font-mono text-neo-green uppercase">
                  Joined
                </div>
                <div className="text-white font-black text-sm mt-2 leading-none">
                  {ghStats.joined}
                </div>
              </div>
            </div>

            <div className="border-2 border-neo-green/30 p-3 bg-neo-black mb-5 flex-1 flex flex-col justify-center">
              <p className="text-[10px] font-mono text-neo-green/70 uppercase tracking-widest mb-2">
                Contribution_Activity
              </p>
              {heatmapStatus === "live" ? (
                <div
                  role="img"
                  aria-label="GitHub contribution heatmap for the past year"
                  className="grid grid-rows-7 gap-[2px] w-full"
                  style={{
                    gridTemplateColumns: `repeat(${weeks}, 1fr)`,
                    aspectRatio: `${weeks} / 7`,
                  }}
                >
                  {heatmapDays.map((d, i) => {
                    const dow = (firstDow + i) % 7;
                    const week = Math.floor((firstDow + i) / 7);
                    return (
                      <div
                        key={d.date}
                        title={`${d.date}: ${d.count} contribution${
                          d.count === 1 ? "" : "s"
                        }`}
                        style={{
                          gridColumn: week + 1,
                          gridRow: dow + 1,
                          backgroundColor: GH_LEVELS[d.level] || GH_LEVELS[0],
                          borderRadius: "1px",
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-xs font-mono text-gray-400"
                >
                  {heatmapStatus === "loading"
                    ? "Loading recent GitHub activity..."
                    : "Active repositories across MERN, TypeScript, and Python ML."}
                </p>
              )}
            </div>

            <a
              href={CODING_PROFILES.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto text-center text-neo-green px-4 py-2.5 font-mono text-xs font-black uppercase border-2 border-neo-green hover:bg-neo-green hover:text-black transition-all"
            >
              View GitHub Profile →
            </a>
          </article>

          {/* LeetCode */}
          <article
            aria-labelledby="coding-leetcode-heading"
            className="reveal flex flex-col border-4 border-white/25 p-5 md:p-6 bg-black shadow-[6px_6px_0_0_#FF9F1C]"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-neo-orange border-2 border-white flex items-center justify-center">
                  <i className="ri-code-box-fill text-xl text-black" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="coding-leetcode-heading"
                    className="text-lg font-black text-white uppercase"
                  >
                    LeetCode
                  </h3>
                  <p className="text-xs font-mono text-neo-orange">
                    @{CODING_PROFILES.leetcode.handle}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 border border-neo-orange text-neo-orange">
                VERIFIED SNAPSHOT
              </span>
            </div>

            <div className="border-2 border-neo-orange/40 bg-neo-black p-5 mb-5">
              <p className="font-mono text-xs text-neo-orange uppercase tracking-widest mb-1">
                Problems Solved
              </p>
              <p className="text-4xl font-black text-white tracking-tight">
                {CODING_PROFILES.leetcode.solved}
              </p>
              <p className="font-mono text-xs text-gray-400 mt-1">
                Data Structures &amp; Algorithms practice in C++
              </p>
            </div>

            <div className="mb-5 flex-1">
              <p className="font-mono text-xs text-gray-400 uppercase mb-2">
                Core Problem-Solving Areas
              </p>
              <ul
                aria-label="LeetCode core problem-solving areas"
                className="space-y-2 font-mono text-xs text-gray-200"
              >
                {CODING_PROFILES.leetcode.focus.map((topic) => (
                  <li
                    key={topic}
                    className="border border-white/15 bg-white/5 px-3 py-2"
                  >
                    &gt; {topic}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={CODING_PROFILES.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto text-center text-neo-orange px-4 py-2.5 font-mono text-xs font-black uppercase border-2 border-neo-orange hover:bg-neo-orange hover:text-black transition-all"
            >
              View LeetCode Profile →
            </a>
          </article>

          {/* CodeChef */}
          <article
            aria-labelledby="coding-codechef-heading"
            className="reveal flex flex-col border-4 border-white/25 p-5 md:p-6 bg-black shadow-[6px_6px_0_0_#A855F7]"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-neo-purple border-2 border-white flex items-center justify-center">
                  <i
                    className="ri-terminal-box-fill text-xl text-white"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3
                    id="coding-codechef-heading"
                    className="text-lg font-black text-white uppercase"
                  >
                    CodeChef
                  </h3>
                  <p className="text-xs font-mono text-neo-purple">
                    @{CODING_PROFILES.codechef.handle}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 border border-neo-purple text-neo-purple">
                VERIFIED SNAPSHOT
              </span>
            </div>

            <div className="border-2 border-neo-purple/40 bg-neo-black p-5 mb-5">
              <p className="font-mono text-xs text-neo-purple uppercase tracking-widest mb-1">
                Problems Solved
              </p>
              <p className="text-4xl font-black text-white tracking-tight">
                {CODING_PROFILES.codechef.solved}
              </p>
              <div className="mt-3 inline-block bg-neo-yellow text-black font-mono text-xs font-bold px-2.5 py-1 border border-black">
                {CODING_PROFILES.codechef.badge}
              </div>
            </div>

            <div className="mb-5 flex-1 font-mono text-xs text-gray-300 space-y-2">
              <p>
                Consistent competitive programming practice in C++ covering
                greedy algorithms, number theory, and contest problem solving.
              </p>
            </div>

            <a
              href={CODING_PROFILES.codechef.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto text-center text-neo-purple px-4 py-2.5 font-mono text-xs font-black uppercase border-2 border-neo-purple hover:bg-neo-purple hover:text-white transition-all"
            >
              View CodeChef Profile →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
