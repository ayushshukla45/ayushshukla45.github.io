/**
 * ============================================================
 *  AYUSH.DEV — SITE SEARCH WIDGET
 * ============================================================
 *  Client-side search indexing About, Skills, Experience,
 *  Achievements, Projects, Coding Profiles, and Contact.
 * ============================================================
 */

(function () {
  "use strict";

  const style = document.createElement("style");
  style.textContent = `
    #search-trigger-btn {
      transition: all 0.2s ease;
    }
    #search-trigger-btn:active { transform: scale(0.92); }

    #site-search-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(4px);
      display: none;
      align-items: flex-start;
      justify-content: center;
      padding: 5vh 1rem 2rem;
      overflow-y: auto;
    }
    #site-search-overlay.open { display: flex; }

    #site-search-panel {
      width: 100%;
      max-width: 640px;
      background: #FFFDF5;
      border: 4px solid #000;
      box-shadow: 8px 8px 0px 0px #000;
      animation: search-pop-in 0.18s ease-out;
      max-height: 85vh;
      display: flex;
      flex-direction: column;
    }
    @keyframes search-pop-in {
      from { opacity: 0; transform: translateY(-12px) scale(0.98); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

    #site-search-input-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem 1.1rem;
      border-bottom: 3px solid #000;
      background: #121212;
      flex-shrink: 0;
    }
    #site-search-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #FFFDF5;
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-size: 1rem;
      font-weight: 700;
    }
    #site-search-input::placeholder { color: #9ca3af; }
    #site-search-close {
      background: #FF2A2A;
      border: 2px solid #000;
      color: #000;
      font-weight: 900;
      width: 30px;
      height: 30px;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    #site-search-close:hover { background: #fff; }

    #site-search-results {
      overflow-y: auto;
      padding: 0.5rem;
    }
    #site-search-results::-webkit-scrollbar { width: 8px; }
    #site-search-results::-webkit-scrollbar-thumb { background: #000; }
    #site-search-results::-webkit-scrollbar-track { background: #eee; }

    .search-section-label {
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #FF70A6;
      background: #121212;
      display: inline-block;
      padding: 2px 8px;
      margin: 0.85rem 0 0.4rem 0.4rem;
    }

    .search-result-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      width: 100%;
      text-align: left;
      background: #fff;
      border: 2px solid #000;
      padding: 0.65rem 0.8rem;
      margin-bottom: 0.5rem;
      cursor: pointer;
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      transition: background 0.12s ease, transform 0.1s ease;
    }
    .search-result-item:hover,
    .search-result-item.kb-active {
      background: #FBFF48;
      transform: translate(-2px, -2px);
      box-shadow: 3px 3px 0px 0px #000;
    }
    .search-result-icon {
      flex-shrink: 0;
      width: 30px;
      height: 30px;
      background: #121212;
      color: #33FF57;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #000;
      font-size: 0.95rem;
    }
    .search-result-title {
      font-weight: 800;
      font-size: 0.9rem;
      color: #121212;
      text-transform: uppercase;
      margin-bottom: 2px;
    }
    .search-result-snippet {
      font-size: 0.78rem;
      color: #4b5563;
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .search-result-snippet mark,
    .search-result-title mark {
      background: #FBFF48;
      color: #121212;
      padding: 0 1px;
    }

    #site-search-empty,
    #site-search-hint {
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      text-align: center;
      color: #6b7280;
      padding: 2.5rem 1rem;
      font-size: 0.85rem;
      font-weight: 700;
    }

    #site-search-footer {
      border-top: 3px solid #000;
      background: #121212;
      color: #d1d5db;
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-size: 0.65rem;
      padding: 0.5rem 1rem;
      display: flex;
      justify-content: space-between;
      flex-shrink: 0;
      letter-spacing: 0.05em;
    }
    #site-search-footer kbd {
      background: #333;
      color: #fff;
      border: 1px solid #555;
      border-radius: 2px;
      padding: 1px 5px;
      font-size: 0.65rem;
      margin: 0 2px;
    }

    @keyframes search-flicker {
      0%, 20%, 40%, 100% { box-shadow: 0 0 0 4px rgba(251,255,72,0); }
      10%, 30%, 55% { box-shadow: 0 0 0 4px rgba(251,255,72,1); }
    }
    .search-flicker-target {
      animation: search-flicker 1.1s ease-in-out;
      position: relative;
      z-index: 5;
    }
    #site-search-close:focus-visible,
    .search-result-item:focus-visible {
      outline: 3px solid #3B82F6;
      outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      #search-trigger-btn,
      #site-search-panel,
      .search-result-item,
      .search-flicker-target {
        animation: none !important;
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function injectTriggerButton() {
    if (document.getElementById("search-trigger-btn")) return;
    const btn = document.createElement("button");
    btn.id = "search-trigger-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Search portfolio");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-controls", "site-search-panel");
    btn.setAttribute("aria-expanded", "false");
    btn.title = "Search (Ctrl+K)";
    btn.innerHTML = '<i class="ri-search-line text-2xl leading-none" aria-hidden="true"></i>';
    btn.className =
      "hidden min-[1440px]:flex fixed bottom-4 left-1 min-[1520px]:left-4 z-[9998] w-12 h-12 p-2.5 rounded-full bg-neo-yellow border-2 border-[#111] shadow-[5px_5px_0_#111] hover:bg-[#111] hover:text-white transition-all items-center justify-center cursor-hover focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2";
    document.body.appendChild(btn);
    btn.addEventListener("click", openSearch);
  }

  const overlay = document.createElement("div");
  overlay.id = "site-search-overlay";
  overlay.innerHTML = `
    <div id="site-search-panel" role="dialog" aria-modal="true" aria-label="Site search">
      <div id="site-search-input-row">
        <i class="ri-search-line text-white text-xl" aria-hidden="true"></i>
        <input
          id="site-search-input"
          type="text"
          role="combobox"
          aria-label="Search portfolio"
          aria-autocomplete="list"
          aria-controls="site-search-results"
          aria-expanded="false"
          aria-activedescendant=""
          placeholder="Search projects, skills, experience, achievements..."
          autocomplete="off"
          spellcheck="false"
        />
        <button id="site-search-close" type="button" aria-label="Close search">&times;</button>
      </div>
      <span id="site-search-live" class="sr-only" role="status" aria-live="polite" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;"></span>
      <div id="site-search-results" role="listbox" aria-label="Search results">
        <div id="site-search-hint">
          Start typing to search Ayush Shukla's portfolio —<br />
          projects, skills, experience, achievements &amp; more.
        </div>
      </div>
      <div id="site-search-footer">
        <span><kbd>Esc</kbd> to close</span>
        <span><kbd>Ctrl</kbd>+<kbd>K</kbd> to open</span>
      </div>
    </div>
  `;

  function initOverlay() {
    if (!document.getElementById("site-search-overlay")) {
      document.body.appendChild(overlay);
    }
    injectTriggerButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOverlay);
  } else {
    initOverlay();
  }

  const resultsEl = () => document.getElementById("site-search-results");
  const inputEl = () => document.getElementById("site-search-input");

  let searchIndex = null;

  function buildIndex() {
    const index = [];

    // About
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      const aboutText = Array.from(aboutSection.querySelectorAll("p"))
        .map((p) => p.textContent.replace(/\s+/g, " ").trim())
        .filter((t) => t.length > 10)
        .join(" ");
      if (aboutText) {
        index.push({
          section: "About",
          icon: "ri-user-3-line",
          title: "Ayush Shukla — B.Tech CSE, SRM University AP",
          snippet: aboutText,
          el: aboutSection,
          sectionId: "about",
        });
      }
    }

    // Skills
    document.querySelectorAll("#skills .skill-category-card").forEach((card) => {
      const title = card.querySelector("h3");
      const pills = Array.from(card.querySelectorAll(".skill-pill"))
        .map((s) => s.textContent.trim())
        .join(", ");
      if (title) {
        index.push({
          section: "Tech Stack",
          icon: "ri-terminal-box-line",
          title: title.textContent.trim(),
          snippet: pills,
          el: card,
          sectionId: "skills",
        });
      }
    });

    // Experience
    document.querySelectorAll("#experience .timeline-entry").forEach((entry) => {
      const role = entry.querySelector("h3");
      const company = entry.querySelector("p");
      const bullets = Array.from(entry.querySelectorAll("li"))
        .map((li) => li.textContent.trim())
        .join(" ");
      index.push({
        section: "Experience",
        icon: "ri-briefcase-4-line",
        title: role ? role.textContent.trim() : "Experience",
        snippet: (company ? company.textContent.trim() + " — " : "") + bullets,
        el: entry,
        sectionId: "experience",
      });
    });

    // Achievements
    document.querySelectorAll("#achievements article").forEach((card) => {
      const title = card.querySelector("h4");
      const detail = card.querySelector("p");
      if (title) {
        index.push({
          section: "Achievements",
          icon: "ri-award-line",
          title: title.textContent.trim(),
          snippet: detail ? detail.textContent.trim() : "",
          el: card,
          sectionId: "achievements",
        });
      }
    });

    // Projects
    document.querySelectorAll("#projects article").forEach((article) => {
      const title = article.querySelector("h3");
      const desc = Array.from(article.querySelectorAll("p"))
        .map((p) => p.textContent.trim())
        .join(" ");
      const tags = Array.from(article.querySelectorAll("span"))
        .map((s) => s.textContent.trim())
        .join(" ");
      const isExtra = Boolean(article.closest(".extra-project-card"));
      index.push({
        section: "Projects",
        icon: "ri-folder-3-line",
        title: title ? title.textContent.trim() : "Project",
        snippet: desc + " " + tags,
        el: article,
        sectionId: "projects",
        isExtraProject: isExtra,
      });
    });

    // Coding Profiles
    const codingStats = document.getElementById("coding-stats");
    if (codingStats) {
      index.push({
        section: "Coding Profiles",
        icon: "ri-bar-chart-2-line",
        title: "GitHub, LeetCode & CodeChef Profiles",
        snippet:
          "ayushshukla45 on GitHub, Ayushshukla67 on LeetCode (200+ problems), ayush_shukla9 on CodeChef (200+ problems, Bronze Badge).",
        el: codingStats,
        sectionId: "coding-stats",
      });
    }

    // Contact
    const contact = document.getElementById("contact");
    if (contact) {
      index.push({
        section: "Contact",
        icon: "ri-mail-line",
        title: "Contact Ayush Shukla",
        snippet: "urayushshukla@gmail.com — SRM University, Andhra Pradesh.",
        el: contact,
        sectionId: "contact",
      });
    }

    return index;
  }

  function getIndex() {
    if (!searchIndex) searchIndex = buildIndex();
    return searchIndex;
  }

  function runSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const words = q.split(/\s+/).filter(Boolean);
    const results = [];

    getIndex().forEach((item) => {
      const title = (item.title || "").toLowerCase();
      const snippet = (item.snippet || "").toLowerCase();
      const sec = (item.section || "").toLowerCase();

      let score = 0;
      let matchedAll = true;
      words.forEach((w) => {
        if (title.includes(w)) score += 3;
        else if (snippet.includes(w)) score += 1;
        else if (sec.includes(w)) score += 1;
        else matchedAll = false;
      });

      if (matchedAll) {
        if (title.startsWith(q)) score += 5;
        results.push(Object.assign({ score }, item));
      }
    });

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 30);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlight(text, words) {
    if (!text) return "";
    const patterns = words
      .filter(Boolean)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!patterns.length) return escapeHtml(text);
    const re = new RegExp("(" + patterns.join("|") + ")", "ig");
    return String(text)
      .split(re)
      .map((part, idx) =>
        idx % 2 === 1 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)
      )
      .join("");
  }

  let currentResults = [];
  let activeIndex = -1;
  let lastFocusedEl = null;

  const liveEl = () => document.getElementById("site-search-live");
  const panelEl = () => document.getElementById("site-search-panel");
  const triggerEl = () => document.getElementById("search-trigger-btn");

  function setSearchLive(text) {
    const el = liveEl();
    if (el) el.textContent = text;
  }

  function renderResults(query) {
    const container = resultsEl();
    const inp = inputEl();
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    currentResults = runSearch(query);
    activeIndex = -1;
    if (inp) {
      inp.setAttribute("aria-activedescendant", "");
      inp.setAttribute("aria-expanded", String(currentResults.length > 0));
    }

    if (!query.trim()) {
      container.innerHTML = `
        <div id="site-search-hint">
          Start typing to search Ayush Shukla's portfolio —<br />
          projects, skills, experience, achievements &amp; more.
        </div>`;
      setSearchLive("");
      return;
    }

    if (currentResults.length === 0) {
      container.innerHTML = `
        <div id="site-search-empty">
          No results for "<span style="color:#121212">${escapeHtml(query)}</span>"<br />Try another keyword.
        </div>`;
      setSearchLive("No search results found.");
      return;
    }

    const groups = {};
    const groupOrder = [];
    currentResults.forEach((r) => {
      if (!groups[r.section]) {
        groups[r.section] = [];
        groupOrder.push(r.section);
      }
      groups[r.section].push(r);
    });

    let html = "";
    let flatIndex = 0;
    groupOrder.forEach((section) => {
      html += `<div class="search-section-label" role="presentation">${section}</div>`;
      groups[section].forEach((r) => {
        html += `
          <button type="button" id="search-result-${flatIndex}" role="option" aria-selected="false" class="search-result-item" data-idx="${flatIndex}">
            <div class="search-result-icon"><i class="${r.icon}" aria-hidden="true"></i></div>
            <div style="min-width:0;">
              <div class="search-result-title">${highlight(r.title, words)}</div>
              <div class="search-result-snippet">${highlight(r.snippet, words)}</div>
            </div>
          </button>`;
        flatIndex++;
      });
    });

    container.innerHTML = html;
    setSearchLive(
      `${currentResults.length} ${
        currentResults.length === 1 ? "result" : "results"
      } available.`
    );

    container.querySelectorAll(".search-result-item").forEach((node) => {
      node.addEventListener("click", () => {
        const idx = parseInt(node.getAttribute("data-idx"), 10);
        jumpToResult(currentResults[idx]);
      });
    });
  }

  function jumpToResult(item) {
    if (!item || !item.el) return;
    closeSearch({ restoreFocus: false });

    if (item.isExtraProject) {
      const parentGrid = item.el.closest(".grid");
      if (parentGrid && parentGrid.classList.contains("hidden")) {
        const btn = document.getElementById("projects-toggle-btn");
        if (btn) btn.click();
      }
    }

    const scrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    setTimeout(() => {
      item.el.scrollIntoView({ behavior: scrollBehavior, block: "center" });
      if (!prefersReducedMotion()) {
        setTimeout(() => {
          item.el.classList.add("search-flicker-target");
          item.el.addEventListener(
            "animationend",
            () => item.el.classList.remove("search-flicker-target"),
            { once: true }
          );
        }, 350);
      }
    }, 80);
  }

  function openSearch() {
    if (!overlay.classList.contains("open")) {
      lastFocusedEl =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    }
    overlay.classList.add("open");
    const trigger = triggerEl();
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    renderResults("");
    setTimeout(() => inputEl()?.focus(), 50);
  }

  function closeSearch(options) {
    const restoreFocus =
      !options || options.restoreFocus !== false;
    overlay.classList.remove("open");
    const trigger = triggerEl();
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    const inp = inputEl();
    if (inp) {
      inp.value = "";
      inp.setAttribute("aria-activedescendant", "");
      inp.setAttribute("aria-expanded", "false");
    }
    setSearchLive("");
    if (
      restoreFocus &&
      lastFocusedEl &&
      document.contains(lastFocusedEl) &&
      typeof lastFocusedEl.focus === "function"
    ) {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function moveActive(delta) {
    const items = Array.from(document.querySelectorAll(".search-result-item"));
    if (!items.length) return;
    activeIndex = (activeIndex + delta + items.length) % items.length;
    items.forEach((n, idx) => {
      const isSelected = idx === activeIndex;
      n.classList.toggle("kb-active", isSelected);
      n.setAttribute("aria-selected", String(isSelected));
    });
    const activeItem = items[activeIndex];
    const inp = inputEl();
    if (inp && activeItem.id) {
      inp.setAttribute("aria-activedescendant", activeItem.id);
    }
    activeItem.scrollIntoView({ block: "nearest" });
  }

  document.addEventListener("keydown", (e) => {
    const isOpen = overlay.classList.contains("open");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      isOpen ? closeSearch() : openSearch();
      return;
    }
    if (!isOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeSearch();
    } else if (e.key === "Tab") {
      const panel = panelEl();
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll("input, button:not([disabled])")
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      moveActive(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      moveActive(-1);
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && currentResults[activeIndex]) {
        jumpToResult(currentResults[activeIndex]);
      } else if (currentResults.length > 0) {
        jumpToResult(currentResults[0]);
      }
    }
  });

  function bindOverlayEvents() {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeSearch();
    });
    const closeBtn = document.getElementById("site-search-close");
    if (closeBtn) closeBtn.addEventListener("click", closeSearch);
    const inp = inputEl();
    if (inp) inp.addEventListener("input", (e) => renderResults(e.target.value));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindOverlayEvents);
  } else {
    bindOverlayEvents();
  }

  window.PortfolioSearch = {
    getIndex,
    runSearch,
    jumpToResult,
    open: openSearch,
    close: closeSearch,
  };
})();
