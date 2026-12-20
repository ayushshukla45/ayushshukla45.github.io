/**
 * ============================================================
 *  AYUSH.DEV — ONBOARDING HINT POPUPS
 * ============================================================
 *  Fixed Neo-Brutalist search & chat hint popups above the
 *  bottom corner triggers with curved SVG pointer arrows.
 *  - Auto-shows once per session on viewports >= 768px:
 *    Search slides in at 1.5s, Chat at 1.9s; each stays 5s.
 *  - Re-appears on hover or keyboard focus of its trigger.
 *  - Respects prefers-reduced-motion and click-to-open.
 * ============================================================
 */

(function () {
  "use strict";

  const SESSION_KEY = "ayush_hints_shown_v1";

  const style = document.createElement("style");
  style.textContent = `
    .floating-hint-popup {
      position: fixed;
      z-index: 9998;
      display: flex;
      flex-direction: column;
      pointer-events: none;
      opacity: 0;
      visibility: hidden;
      transform: translateY(14px);
      transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  visibility 0.28s ease;
    }

    .floating-hint-popup.is-visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .floating-hint-popup.hint-left {
      align-items: flex-start;
    }

    .floating-hint-popup.hint-right {
      align-items: flex-end;
    }

    .floating-hint-box {
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-weight: 700;
      font-size: 12px;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      line-height: 1.35;
      color: #111;
      border: 2px solid #111;
      box-shadow: 4px 4px 0 #111;
      padding: 8px 11px;
      white-space: nowrap;
      cursor: pointer;
      pointer-events: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .floating-hint-popup.is-visible .floating-hint-box {
      pointer-events: auto;
    }

    .floating-hint-popup.hint-left .floating-hint-box {
      background: #FBFF48;
    }

    .floating-hint-popup.hint-right .floating-hint-box {
      background: #33FF57;
    }

    .floating-hint-box:focus-visible {
      outline: 3px solid #3B82F6;
      outline-offset: 2px;
    }

    .floating-hint-box kbd {
      background: #111;
      color: #fff;
      border-radius: 2px;
      padding: 1px 5px;
      font-size: 11px;
      font-family: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
      font-weight: 700;
      display: inline-block;
    }

    .floating-hint-arrow {
      width: 30px;
      height: 28px;
      margin-top: 2px;
      pointer-events: none;
      display: block;
      flex-shrink: 0;
    }

    .floating-hint-popup.hint-left .floating-hint-arrow {
      margin-left: 16px;
    }

    .floating-hint-popup.hint-right .floating-hint-arrow {
      margin-right: 16px;
    }

    @media (prefers-reduced-motion: reduce) {
      .floating-hint-popup {
        transform: none !important;
        transition: opacity 0.01s linear, visibility 0.01s linear !important;
      }
      .floating-hint-popup.is-visible {
        transform: none !important;
      }
    }

    @media (max-width: 767px) {
      .floating-hint-popup {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  function leftArrowSvg() {
    return `
      <svg class="floating-hint-arrow" viewBox="0 0 30 28" fill="none" aria-hidden="true">
        <path d="M20 2 C6 7, 25 15, 11 25" stroke="#111" stroke-width="2.4" stroke-linecap="round" />
        <path d="M7 19 L11 25 L18 22" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `;
  }

  function rightArrowSvg() {
    return `
      <svg class="floating-hint-arrow" viewBox="0 0 30 28" fill="none" aria-hidden="true">
        <path d="M10 2 C24 7, 5 15, 19 25" stroke="#111" stroke-width="2.4" stroke-linecap="round" />
        <path d="M12 22 L19 25 L23 19" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `;
  }

  function positionPopup(popup, btn, side) {
    if (!popup || !btn) return false;
    const rect = btn.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      popup.style.display = "none";
      return false;
    }
    popup.style.display = "flex";
    const bottomOffset = Math.max(60, window.innerHeight - rect.top + 4);
    popup.style.bottom = `${bottomOffset}px`;
    if (side === "left") {
      popup.style.left = `${Math.max(8, rect.left)}px`;
      popup.style.right = "auto";
    } else {
      popup.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
      popup.style.left = "auto";
    }
    return true;
  }

  function setupHint({ id, btnId, side, htmlContent, arrowHtml, onOpen, autoDelayMs }) {
    const btn = document.getElementById(btnId);
    if (!btn || document.getElementById(id)) return null;

    const popup = document.createElement("div");
    popup.id = id;
    popup.className = `floating-hint-popup ${side === "left" ? "hint-left" : "hint-right"}`;
    popup.innerHTML = `
      <button type="button" class="floating-hint-box">${htmlContent}</button>
      ${arrowHtml}
    `;
    document.body.appendChild(popup);

    const box = popup.querySelector(".floating-hint-box");
    const state = { autoActive: false, hoverActive: false, focusActive: false };

    function syncVisibility() {
      const visibleRect = positionPopup(popup, btn, side);
      const shouldShow =
        visibleRect &&
        window.innerWidth >= 768 &&
        (state.autoActive || state.hoverActive || state.focusActive);
      popup.classList.toggle("is-visible", shouldShow);
    }

    function hideAll() {
      state.autoActive = false;
      state.hoverActive = false;
      state.focusActive = false;
      syncVisibility();
    }

    box.addEventListener("click", (e) => {
      e.stopPropagation();
      hideAll();
      onOpen();
    });

    box.addEventListener("mouseenter", () => {
      state.hoverActive = true;
      syncVisibility();
    });
    box.addEventListener("mouseleave", () => {
      state.hoverActive = false;
      syncVisibility();
    });
    btn.addEventListener("mouseenter", () => {
      state.hoverActive = true;
      syncVisibility();
    });
    btn.addEventListener("mouseleave", () => {
      state.hoverActive = false;
      syncVisibility();
    });
    btn.addEventListener("focus", () => {
      state.focusActive = true;
      syncVisibility();
    });
    btn.addEventListener("blur", () => {
      state.focusActive = false;
      syncVisibility();
    });
    btn.addEventListener("click", hideAll);

    window.addEventListener("resize", syncVisibility, { passive: true });
    positionPopup(popup, btn, side);

    return {
      scheduleAuto() {
        setTimeout(() => {
          if (window.innerWidth < 768) return;
          if (!positionPopup(popup, btn, side)) return;
          state.autoActive = true;
          syncVisibility();
          setTimeout(() => {
            state.autoActive = false;
            syncVisibility();
          }, 5000);
        }, autoDelayMs);
      },
    };
  }

  function hasSeenThisSession() {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  }

  function markSeenThisSession() {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }

  function mountHints() {
    const searchHint = setupHint({
      id: "search-hint-popup",
      btnId: "search-trigger-btn",
      side: "left",
      htmlContent: 'SEARCH THIS PAGE <kbd>CTRL</kbd>+<kbd>K</kbd>',
      arrowHtml: leftArrowSvg(),
      autoDelayMs: 1500,
      onOpen: () => {
        if (window.PortfolioSearch && window.PortfolioSearch.open) {
          window.PortfolioSearch.open();
        } else {
          document.getElementById("search-trigger-btn")?.click();
        }
      },
    });

    const chatHint = setupHint({
      id: "chat-hint-popup",
      btnId: "assistant-trigger-btn",
      side: "right",
      htmlContent: "CHAT WITH PORTFOLIO",
      arrowHtml: rightArrowSvg(),
      autoDelayMs: 1900,
      onOpen: () => {
        if (window.PortfolioGuide && window.PortfolioGuide.open) {
          window.PortfolioGuide.open();
        } else {
          document.getElementById("assistant-trigger-btn")?.click();
        }
      },
    });

    if (!searchHint && !chatHint) return;

    if (window.innerWidth >= 768 && !hasSeenThisSession()) {
      markSeenThisSession();
      searchHint?.scheduleAuto();
      chatHint?.scheduleAuto();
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
        mountHints();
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
