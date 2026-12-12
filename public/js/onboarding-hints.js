/**
 * ============================================================
 *  AYUSH.DEV — FLOATING ACTION BUTTON TOOLTIPS
 * ============================================================
 *  Shows Search (Ctrl+K) and Portfolio Quick Guide labels
 *  only on hover or keyboard focus so underlying headings
 *  and text remain unobstructed while browsing.
 * ============================================================
 */

(function () {
  "use strict";

  const style = document.createElement("style");
  style.textContent = `
    .floating-hint-bubble {
      position: absolute;
      bottom: calc(100% + 12px);
      font-family: "JetBrains Mono", monospace;
      font-weight: 800;
      font-size: 0.75rem;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      line-height: 1.3;
      color: #121212;
      border: 2px solid #111;
      box-shadow: 5px 5px 0px 0px #111;
      padding: 0.45rem 0.75rem;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      visibility: hidden;
      transform: translateY(4px);
      transition: opacity 0.16s ease, transform 0.16s ease, visibility 0.16s ease;
    }

    #search-trigger-btn .floating-hint-bubble {
      left: 0;
      background: #FBFF48;
      text-align: left;
    }

    #assistant-trigger-btn .floating-hint-bubble {
      right: 0;
      background: #33FF57;
      text-align: right;
    }

    .floating-hint-bubble kbd {
      background: #121212;
      color: #fff;
      border-radius: 2px;
      padding: 1px 5px;
      font-size: 0.7rem;
      margin: 0 1px;
    }

    #search-trigger-btn:hover .floating-hint-bubble,
    #search-trigger-btn:focus-visible .floating-hint-bubble,
    #assistant-trigger-btn:hover .floating-hint-bubble,
    #assistant-trigger-btn:focus-visible .floating-hint-bubble {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
      .floating-hint-bubble {
        transition: none;
        transform: none;
      }
    }

    @media (max-width: 640px) {
      .floating-hint-bubble {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);

  function attachTooltips() {
    const searchBtn = document.getElementById("search-trigger-btn");
    const assistantBtn = document.getElementById("assistant-trigger-btn");

    if (searchBtn && !searchBtn.querySelector(".floating-hint-bubble")) {
      const tip = document.createElement("span");
      tip.className = "floating-hint-bubble";
      tip.setAttribute("aria-hidden", "true");
      tip.innerHTML = 'Search portfolio <kbd>Ctrl</kbd>+<kbd>K</kbd>';
      searchBtn.appendChild(tip);
    }

    if (assistantBtn && !assistantBtn.querySelector(".floating-hint-bubble")) {
      const tip = document.createElement("span");
      tip.className = "floating-hint-bubble";
      tip.setAttribute("aria-hidden", "true");
      tip.textContent = "Portfolio Quick Guide";
      assistantBtn.appendChild(tip);
    }
  }

  function init() {
    let tries = 0;
    const check = setInterval(() => {
      tries++;
      if (
        document.getElementById("search-trigger-btn") &&
        document.getElementById("assistant-trigger-btn")
      ) {
        clearInterval(check);
        attachTooltips();
      } else if (tries > 40) {
        clearInterval(check);
      }
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
