/**
 * ============================================================
 *  AYUSH.DEV — PORTFOLIO GUIDE (RULE-BASED, NO AI)
 * ============================================================
 *  Lightweight client-side FAQ guide powered by keyword rules
 *  and window.PortfolioSearch. No LLM or external API calls.
 * ============================================================
 */

(function () {
  "use strict";

  const style = document.createElement("style");
  style.textContent = `
    #assistant-trigger-btn {
      transition: all 0.2s ease;
    }
    #assistant-trigger-btn:active { transform: scale(0.92); }
    #assistant-trigger-dot {
      position: absolute;
      top: -2px;
      right: -2px;
      width: 14px;
      height: 14px;
      background: #FF2A2A;
      border: 2px solid #000;
      border-radius: 50%;
    }

    #assistant-panel {
      position: fixed;
      bottom: 96px;
      right: 24px;
      width: 380px;
      max-width: calc(100vw - 32px);
      height: 540px;
      max-height: calc(100vh - 140px);
      background: #FFFDF5;
      border: 4px solid #000;
      box-shadow: 8px 8px 0px 0px #000;
      z-index: 9998;
      display: none;
      flex-direction: column;
      overflow: hidden;
      animation: assistant-pop-in 0.18s ease-out;
    }
    #assistant-panel.open { display: flex; }
    @keyframes assistant-pop-in {
      from { opacity: 0; transform: translateY(16px) scale(0.97); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

    #assistant-header {
      background: #121212;
      color: #fff;
      padding: 0.85rem 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 3px solid #000;
      flex-shrink: 0;
    }
    #assistant-header-left {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      min-width: 0;
    }
    #assistant-avatar {
      width: 34px;
      height: 34px;
      background: #33FF57;
      border: 2px solid #000;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #000;
      font-size: 1.1rem;
      flex-shrink: 0;
    }
    #assistant-header-title {
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-weight: 800;
      font-size: 0.9rem;
      letter-spacing: 0.03em;
      line-height: 1.1;
    }
    #assistant-header-status {
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #33FF57;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 3px;
      line-height: 1;
    }
    #assistant-header-status .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #33FF57;
      flex-shrink: 0;
      animation: assistant-online-pulse 1.8s ease-in-out infinite;
    }
    @keyframes assistant-online-pulse {
      0%, 100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.35;
        transform: scale(0.82);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      #assistant-header-status .dot {
        animation: none !important;
      }
      #assistant-panel,
      .assistant-msg-row,
      .assistant-chip,
      #assistant-trigger-btn {
        animation: none !important;
        transition: none !important;
      }
    }
    #assistant-close:focus-visible,
    .assistant-chip:focus-visible,
    #assistant-send:focus-visible {
      outline: 3px solid #3B82F6;
      outline-offset: 2px;
    }
    #assistant-close {
      background: #FF2A2A;
      border: 2px solid #000;
      color: #000;
      font-weight: 900;
      width: 28px;
      height: 28px;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    #assistant-close:hover { background: #fff; }

    #assistant-messages {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
      background:
        linear-gradient(#eee 1px, transparent 1px),
        linear-gradient(90deg, #eee 1px, transparent 1px);
      background-size: 24px 24px;
      background-color: #FFFDF5;
    }
    #assistant-messages::-webkit-scrollbar { width: 8px; }
    #assistant-messages::-webkit-scrollbar-thumb { background: #000; }
    #assistant-messages::-webkit-scrollbar-track { background: #eee; }

    .assistant-msg-row {
      display: flex;
      margin-bottom: 0.7rem;
      animation: assistant-msg-in 0.18s ease-out;
    }
    @keyframes assistant-msg-in {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .assistant-msg-row.user { justify-content: flex-end; }
    .assistant-bubble {
      max-width: 84%;
      padding: 0.55rem 0.75rem;
      border: 2px solid #000;
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-size: 0.8rem;
      line-height: 1.45;
      white-space: pre-wrap;
    }
    .assistant-msg-row.bot .assistant-bubble {
      background: #fff;
      box-shadow: 2px 2px 0px 0px #000;
    }
    .assistant-msg-row.user .assistant-bubble {
      background: #FBFF48;
      box-shadow: 2px 2px 0px 0px #000;
    }

    .assistant-chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin: 0.3rem 0 0.8rem 0;
    }
    .assistant-chip {
      background: #121212;
      color: #33FF57;
      border: 2px solid #000;
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.35rem 0.6rem;
      cursor: pointer;
      transition: all 0.12s ease;
      text-transform: uppercase;
    }
    .assistant-chip:hover {
      background: #FBFF48;
      color: #000;
      transform: translate(-1px, -1px);
      box-shadow: 2px 2px 0px 0px #000;
    }

    #assistant-input-row {
      display: flex;
      gap: 0.5rem;
      padding: 0.75rem;
      border-top: 3px solid #000;
      background: #fff;
      flex-shrink: 0;
    }
    #assistant-input {
      flex: 1;
      border: 2px solid #000;
      padding: 0.55rem 0.7rem;
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-size: 0.85rem;
      font-weight: 600;
      outline: none;
    }
    #assistant-input:focus { background: #FBFF48; }
    #assistant-send {
      background: #121212;
      color: #33FF57;
      border: 2px solid #000;
      width: 42px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 1.05rem;
    }
    #assistant-send:hover { background: #33FF57; color: #000; }

    @media (max-width: 480px) {
      #assistant-panel {
        right: 16px;
        left: 16px;
        width: auto;
        bottom: 88px;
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

  let lastFocusedEl = null;

  function buildUI() {
    if (document.getElementById("assistant-trigger-btn")) return;

    const btn = document.createElement("button");
    btn.id = "assistant-trigger-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Open portfolio guide");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-controls", "assistant-panel");
    btn.setAttribute("aria-expanded", "false");
    btn.title = "Quick Portfolio Guide";
    btn.className =
      "hidden min-[1440px]:flex fixed bottom-4 right-1 min-[1520px]:right-4 z-[9998] w-12 h-12 p-2.5 rounded-full bg-neo-green border-2 border-[#111] shadow-[5px_5px_0_#111] hover:bg-[#111] hover:text-neo-green transition-all items-center justify-center cursor-hover focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2";
    btn.innerHTML = `
      <i class="ri-message-3-fill text-2xl leading-none" aria-hidden="true"></i>
      <span id="assistant-trigger-dot"></span>
    `;
    document.body.appendChild(btn);

    const panel = document.createElement("div");
    panel.id = "assistant-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-hidden", "true");
    panel.setAttribute("aria-label", "Portfolio quick guide");
    panel.innerHTML = `
      <div id="assistant-header">
        <div id="assistant-header-left">
          <div id="assistant-avatar"><i class="ri-terminal-line" aria-hidden="true"></i></div>
          <div style="min-width:0;">
            <div id="assistant-header-title">AYUSH_GUIDE</div>
            <div id="assistant-header-status"><span class="dot" aria-hidden="true"></span><span>ONLINE</span></div>
          </div>
        </div>
        <button id="assistant-close" type="button" aria-label="Close guide">&times;</button>
      </div>
      <div id="assistant-messages" role="log" aria-live="polite" aria-relevant="additions" aria-label="Portfolio guide conversation"></div>
      <div id="assistant-input-row">
        <input
          id="assistant-input"
          type="text"
          aria-label="Ask about Ayush's portfolio"
          placeholder="Ask about projects, skills, resume..."
          autocomplete="off"
          spellcheck="false"
        />
        <button id="assistant-send" type="button" aria-label="Send message"><i class="ri-send-plane-fill" aria-hidden="true"></i></button>
      </div>
    `;
    document.body.appendChild(panel);

    btn.addEventListener("click", toggleAssistant);
    document
      .getElementById("assistant-close")
      .addEventListener("click", () => closeAssistant({ restoreFocus: true }));
    document
      .getElementById("assistant-send")
      .addEventListener("click", handleSend);

    document.addEventListener("click", (e) => {
      if (!panel.classList.contains("open")) return;
      if (!panel.contains(e.target) && !btn.contains(e.target)) {
        closeAssistant({ restoreFocus: false });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("open")) {
        e.preventDefault();
        closeAssistant({ restoreFocus: true });
      }
    });

    document.getElementById("assistant-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleSend();
    });
  }

  function toggleAssistant() {
    const panel = document.getElementById("assistant-panel");
    if (panel.classList.contains("open")) {
      closeAssistant({ restoreFocus: true });
    } else {
      openAssistant();
    }
  }

  let greeted = false;
  function openAssistant() {
    const panel = document.getElementById("assistant-panel");
    const trigger = document.getElementById("assistant-trigger-btn");
    if (!panel.classList.contains("open")) {
      lastFocusedEl =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    }
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    const dot = document.getElementById("assistant-trigger-dot");
    if (dot) dot.remove();
    if (!greeted) {
      greeted = true;
      addBotMessage(
        "Hi! I'm Ayush's portfolio guide. Ask me about his projects, CCC Digital India internship, skills, achievements, or resume.",
        defaultChips()
      );
    }
    setTimeout(() => document.getElementById("assistant-input")?.focus(), 80);
  }

  function closeAssistant(options) {
    const panel = document.getElementById("assistant-panel");
    const trigger = document.getElementById("assistant-trigger-btn");
    const wasOpen = panel.classList.contains("open");
    const restoreFocus =
      !options || options.restoreFocus !== false;
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    if (
      wasOpen &&
      restoreFocus &&
      lastFocusedEl &&
      document.contains(lastFocusedEl) &&
      typeof lastFocusedEl.focus === "function"
    ) {
      lastFocusedEl.focus();
    } else if (wasOpen && restoreFocus && trigger) {
      trigger.focus();
    }
    lastFocusedEl = null;
  }

  function scrollToBottom() {
    const box = document.getElementById("assistant-messages");
    box.scrollTop = box.scrollHeight;
  }

  function addUserMessage(text) {
    const box = document.getElementById("assistant-messages");
    const row = document.createElement("div");
    row.className = "assistant-msg-row user";
    row.innerHTML = `<div class="assistant-bubble"></div>`;
    row.querySelector(".assistant-bubble").textContent = text;
    box.appendChild(row);
    scrollToBottom();
  }

  function addBotMessage(text, chips) {
    const box = document.getElementById("assistant-messages");
    const row = document.createElement("div");
    row.className = "assistant-msg-row bot";
    row.innerHTML = `<div class="assistant-bubble"></div>`;
    row.querySelector(".assistant-bubble").textContent = text;
    box.appendChild(row);

    if (chips && chips.length) {
      const chipRow = document.createElement("div");
      chipRow.className = "assistant-chip-row";
      chips.forEach((chip) => {
        const c = document.createElement("button");
        c.type = "button";
        c.className = "assistant-chip";
        c.textContent = chip.label;
        c.addEventListener("click", () => chip.action());
        chipRow.appendChild(c);
      });
      box.appendChild(chipRow);
    }
    scrollToBottom();
  }

  function getIndex() {
    if (window.PortfolioSearch && window.PortfolioSearch.getIndex) {
      return window.PortfolioSearch.getIndex();
    }
    return [];
  }

  function jumpTo(item) {
    closeAssistant({ restoreFocus: false });
    if (window.PortfolioSearch && window.PortfolioSearch.jumpToResult) {
      window.PortfolioSearch.jumpToResult(item);
    } else if (item && item.sectionId) {
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  }

  function scrollToSection(id) {
    closeAssistant({ restoreFocus: false });
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  function itemsBySection(sectionName, limit) {
    return getIndex()
      .filter((i) => i.section === sectionName)
      .slice(0, limit || 6);
  }

  function chipsFromItems(items) {
    return items.map((item) => ({
      label: item.title,
      action: () => jumpTo(item),
    }));
  }

  function defaultChips() {
    return [
      { label: "Projects", action: () => runRule("projects") },
      { label: "Experience", action: () => runRule("experience") },
      { label: "Skills", action: () => runRule("skills") },
      { label: "Resume", action: () => runRule("resume") },
      { label: "Contact", action: () => runRule("contact") },
    ];
  }

  const RULES = [
    {
      id: "greeting",
      test: (q) => /\b(hi|hello|hey|yo|good\s?(morning|evening|afternoon))\b/.test(q),
      run: () =>
        addBotMessage(
          "Hello! Choose a topic below or ask about Ayush's projects, internship, skills, or coding profiles.",
          defaultChips()
        ),
    },
    {
      id: "education",
      test: (q) => /\b(education|university|college|srm|cgpa|gpa|degree|graduation)\b/.test(q),
      run: () =>
        addBotMessage(
          "Ayush Shukla is pursuing a B.Tech in Computer Science and Engineering at SRM University, Andhra Pradesh (Aug 2024 – May 2028) with a CGPA of 8.79.",
          [{ label: "Go to About", action: () => scrollToSection("about") }]
        ),
    },
    {
      id: "skills",
      test: (q) => /\b(skill|tech|stack|language|framework|library|libraries)\b/.test(q),
      run: () =>
        addBotMessage(
          "Ayush works across C++, C, Python, JavaScript/TypeScript, React.js, Tailwind CSS, Node.js/Express/MongoDB (project exposure), MySQL, and Scikit-learn/Pandas/NumPy/Streamlit.",
          [{ label: "View Tech Stack", action: () => scrollToSection("skills") }]
        ),
    },
    {
      id: "projects",
      test: (q) => /\b(project|rentie|findash|student|predictor|built|work|demo)\b/.test(q),
      run: () => {
        const items = itemsBySection("Projects", 4);
        if (items.length) {
          addBotMessage(
            "Here are Ayush's key projects — select one to jump to it:",
            chipsFromItems(items).concat([
              { label: "All Projects", action: () => scrollToSection("projects") },
            ])
          );
        } else {
          scrollToSection("projects");
        }
      },
    },
    {
      id: "experience",
      test: (q) => /\b(experience|intern|ccc|google|next tech|ambassador|job)\b/.test(q),
      run: () =>
        addBotMessage(
          "Ayush interned at CCC Digital India Pvt. Ltd. (May–Jul 2026, Experiential AI Product Development Program — React, TypeScript, Recharts & TanStack Query, recognized in the top 18 of 95 interns with a Certificate of Merit), served as a Google Student Ambassador, and was a Frontend Developer Associate at Next Tech Labs.",
          [{ label: "View Experience", action: () => scrollToSection("experience") }]
        ),
    },
    {
      id: "achievements",
      test: (q) => /\b(achieve|award|cert|flipkart|grid|mongodb|gssoc|open source|product matters|guwahati)\b/.test(q),
      run: () =>
        addBotMessage(
          "Verified highlights include CCC Digital India Certificate of Merit (Top 18 of 95 interns), Flipkart GRiD 8.0 Data Science Track (National Semi-Finalist), MongoDB Certified Developer Associate, Product Matters 5.0 (E-Cell, IIT Guwahati), Google Gemini Student Ambassador Program, GSSoC 2025, and OSCI 2025.",
          [{ label: "View Achievements", action: () => scrollToSection("achievements") }]
        ),
    },
    {
      id: "resume",
      test: (q) => /\b(resume|cv|download|pdf)\b/.test(q),
      run: () =>
        addBotMessage("You can download Ayush Shukla's latest resume PDF below.", [
          {
            label: "Download Resume PDF",
            action: () => {
              closeAssistant({ restoreFocus: false });
              window.open(
                "/Assets/Resume/Ayush_Shukla_Resume.pdf",
                "_blank",
                "noopener,noreferrer"
              );
            },
          },
        ]),
    },
    {
      id: "contact",
      test: (q) => /\b(contact|email|hire|reach|connect|linkedin)\b/.test(q),
      run: () =>
        addBotMessage(
          "You can reach Ayush at urayushshukla@gmail.com or connect on LinkedIn (in/urayushshukla).",
          [{ label: "Open Contact Section", action: () => scrollToSection("contact") }]
        ),
    },
    {
      id: "coding",
      test: (q) => /\b(github|leetcode|codechef|dsa|coding|profile)\b/.test(q),
      run: () =>
        addBotMessage(
          "Ayush is @ayushshukla45 on GitHub, @Ayushshukla67 on LeetCode (200+ problems), and @ayush_shukla9 on CodeChef (200+ problems, Bronze Badge).",
          [{ label: "View Coding Profiles", action: () => scrollToSection("coding-stats") }]
        ),
    },
  ];

  function runRule(id) {
    const rule = RULES.find((r) => r.id === id);
    if (rule) rule.run();
  }

  function handleQuery(raw) {
    const q = raw.toLowerCase().trim();
    for (const rule of RULES) {
      if (rule.test(q)) {
        rule.run();
        return;
      }
    }

    if (window.PortfolioSearch && window.PortfolioSearch.runSearch) {
      const results = window.PortfolioSearch.runSearch(raw).slice(0, 4);
      if (results.length) {
        addBotMessage(
          `Matching sections for "${raw}":`,
          chipsFromItems(results)
        );
        return;
      }
    }

    addBotMessage(
      "Try asking about projects, experience, skills, achievements, resume, or contact — or press Ctrl+K to search.",
      defaultChips()
    );
  }

  function handleSend() {
    const input = document.getElementById("assistant-input");
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = "";
    handleQuery(text);
  }

  window.PortfolioGuide = {
    open: openAssistant,
    close: closeAssistant,
    toggle: toggleAssistant,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildUI);
  } else {
    buildUI();
  }
})();
