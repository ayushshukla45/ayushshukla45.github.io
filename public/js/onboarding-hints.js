/**
 * ============================================================
 *  AYUSH.DEV — FIRST-LOAD ONBOARDING HINTS
 * ============================================================
 *  Subtle temporary pointers to the search (Ctrl+K) and
 *  portfolio guide buttons on initial load. Respects
 *  prefers-reduced-motion.
 * ============================================================
 */

(function () {
  "use strict";

  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const style = document.createElement("style");
  style.textContent = `
    .onboard-hint {
      position: fixed;
      z-index: 9997;
      display: flex;
      flex-direction: column;
      pointer-events: none;
      opacity: 0;
      animation: onboard-hint-life 3.5s ease-in-out forwards;
    }
    .onboard-hint-left  { left: 92px;  bottom: 70px; align-items: flex-start; }
    .onboard-hint-right { right: 92px; bottom: 70px; align-items: flex-end; }

    @keyframes onboard-hint-life {
      0%   { opacity: 0; transform: translateY(4px); }
      15%  { opacity: 1; transform: translateY(0); }
      80%  { opacity: 1; }
      100% { opacity: 0; transform: translateY(4px); }
    }

    .onboard-bubble {
      font-family: "JetBrains Mono", monospace;
      font-weight: 800;
      font-size: 0.78rem;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      line-height: 1.35;
      color: #121212;
      border: 3px solid #000;
      box-shadow: 4px 4px 0px 0px #000;
      padding: 0.5rem 0.8rem;
      max-width: 200px;
    }
    .onboard-hint-left .onboard-bubble  { background: #FBFF48; text-align: left; }
    .onboard-hint-right .onboard-bubble { background: #33FF57; text-align: right; }
    .onboard-bubble kbd {
      background: #121212;
      color: #fff;
      border-radius: 2px;
      padding: 1px 6px;
      font-size: 0.74rem;
      margin: 0 1px;
    }

    @media (max-width: 640px) {
      .onboard-hint { display: none; }
    }
  `;
  document.head.appendChild(style);

  function buildHints() {
    const leftHint = document.createElement("div");
    leftHint.className = "onboard-hint onboard-hint-left";
    leftHint.innerHTML = `<div class="onboard-bubble">Search portfolio <kbd>Ctrl</kbd>+<kbd>K</kbd></div>`;

    const rightHint = document.createElement("div");
    rightHint.className = "onboard-hint onboard-hint-right";
    rightHint.innerHTML = `<div class="onboard-bubble">Portfolio Quick Guide</div>`;

    document.body.appendChild(leftHint);
    document.body.appendChild(rightHint);

    [leftHint, rightHint].forEach((hint) => {
      hint.addEventListener("animationend", (e) => {
        if (e.target === hint && e.animationName === "onboard-hint-life") {
          hint.remove();
        }
      });
    });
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
        buildHints();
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
