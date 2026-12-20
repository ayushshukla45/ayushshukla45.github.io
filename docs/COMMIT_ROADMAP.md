# 10-Day Portfolio Development & Commit Roadmap

**Owner:** Ayush Shukla (`ayushshukla45`)  
**Repository:** `https://github.com/ayushshukla45/ayushshukla45.github.io`  
**Target Site:** `https://ayushshukla45.github.io`  
**Lifecycle Goal:** Build a genuinely production-ready, factually verified developer portfolio progressively over a 10-day engineering schedule (~100 total commits target, never manufactured or artificially split).

---

## Schedule Overview (From Current Verified State)

### DAY 1 — Repository Cleanup, Factual Corrections, Config & Content Architecture *(2026-12-12 — Completed)*
- **Executed today (`Commits #2`–`#15`, `14` commits created today on top of initial commit `#1`):**
  - Removed all 63 original-owner assets (`cv2.pdf`, `company_logos/*`, `images/*`).
  - Configured Next.js static export (`output: "export"`), ESLint (`next/core-web-vitals`), and verified project media + resume PDF.
  - Applied factual audit corrections (`portfolio.js`, `assistant-widget.js`, `ProjectsSection.jsx`, `student-predictor-card.svg`; removed unverified `Coding-skill-project` / `stock-optimizer-card.svg`).
  - Committed modular React sections (`Navbar`, `Hero`, `About`, `Skills`, `Experience`, `Projects`, `CodingStats`, `Contact`, `Footer`), Neo-Brutalist styling, `page.js`, client widgets, SEO metadata/assets, and this 10-day schedule architecture.

---

### DAY 1.5 — Pre-Day-2 Dynamic Requirement: Personal Portrait & About Section Redesign *(2026-12-12 — Completed)*
- **Commits `#16`–`#18` (added cleanly without modifying Day 1 history):**
  - Added verified black-and-white illustrated portrait (`public/Assets/profile/ayush-portrait.jpg`, `1024x1024`).
  - Updated `PROFILE` in `app/data/portfolio.js` with `WHO AM I?` 3-line intro, `intuition` highlight word, `degreeShort` (`B.Tech CSE`), and personalized quote statements.
  - Redesigned `app/components/AboutSection.jsx` into a balanced two-column Neo-Brutalist layout: black/white/yellow academic portrait card on the left, `/// ABOUT_ME` + `WHO AM I?` 3-line desktop paragraph + yellow-highlighted `intuition` + purple-accented quotes on the right.
  - Verified with `npm run lint`, `npm run build`, and headless Edge viewport checks across `360px`, `768px`, `1280px`, and `1440px` (`0` console errors, `0` horizontal overflow).

- **Commits `#19`–`#59` (Pre-Day-2 Batches 2–20 — Skills Alignment, Contact Web3Forms & Location Fix, Assistant `ONLINE` Status, Rentie Poster, ProjectCard Frame, Hero/About Editorial Split, Proportion Tightening, Hover Tooltips, Unified `1400px` Grid, Hero/About Polish, Larger Widget Buttons, Animated Divider Move, `520px` Grid/Spacing Spec, Final 4 Hero Fixes, Behind-Card Circle/Portrait Fit, Proportional `68px` Accent, Hint Popups/`CODE` Word & Borderless `963×963` Portrait Asset, `2026-12-13` — Completed):**
  - Fixed `SkillsSection.jsx` alignment (`md:min-h-[4.25rem]` consistent header divider + removed `mt-auto` bottom-anchoring gap across all 6 cards while keeping `LEARNING_TOPICS` coursework notice).
  - Upgraded `ContactSection.jsx` with strict validation, direct Web3Forms JSON submission (`NEXT_PUBLIC_WEB3FORMS_KEY` in gitignored `.env.local`, documented in `.env.example`), `"SEND MESSAGE"` / `"SENDING..."` states, `Copy urayushshukla@gmail.com` fallback on error, and clean location text (`"SRM University, Andhra Pradesh, India"`).
  - Updated `public/js/assistant-widget.js` status badge from `NO AI` to `ONLINE` with smooth green dot pulse and `prefers-reduced-motion: reduce` support, and converted `public/js/onboarding-hints.js` labels into hover/focus-only tooltips so headings remain unobstructed.
  - Replaced `rentie.png` with user-supplied `rentie.jpg` (`Rentie Summer 2026`, `1024×582`), updated `app/data/portfolio.js`, and refined `ProjectCard` in `ProjectsSection.jsx` into uniform 2-column Neo-Brutalist frames without image overlays and with stacked GitHub/Live Demo square buttons.
  - Redesigned `HeroSection.jsx` inside `max-w-6xl` (`gap-8`) with scaled `SOFTWARE DEVELOPER` typography, `max-w-[360px]` portrait card (`lg:ml-2`), animated bouncing blue square, pulsing pink circle, faint `BUILD` watermark (`z-0`), solid white yellow-accented intro container + tech stack line, streamlined `AboutSection.jsx` into a compact `WHO AM I?` card with tactile button focus states, and clamped `.hero-title` down to `320px`.
  - Unified `Navbar.jsx`, `HeroSection.jsx`, and `AboutSection.jsx` under one shared `max-w-[1400px] mx-auto px-8` grid (`lg:grid-cols-[minmax(0,1fr)_480px] gap-x-16 items-stretch`) with `clamp(64px, 8vw, 144px)` headline, card top/bottom alignment (`112px`/`712px`), `< 1024px` portrait-after-headline order and hamburger nav collapse, plain `max-w-[60ch]` bio, inner portrait crop (`scale-[1.06]`), `2px`/`5px` box tokens, `BUILD` removal, and zero-overlap corner buttons.
  - Applied the `520px` desktop portrait grid (`minmax(0,1fr) 520px`, `gap: 64px`, `items-stretch`), wrapped the solid white `z-[1]` card in `relative isolate` with the pulsing pink circle proportioned to `68px` (`-right-[26px] -bottom-[26px]` desktop / `48px` `-right-5 -bottom-5` mobile, `z-0`) behind it, and centered the stretched image inside a `1:1` `aspect-square overflow-hidden` frame (`scale-[1.06] object-cover object-bottom` on white) showing full curly hair through shoulders with zero outer border lines while aligning card top/bottom to the badge (`166`/`290`) and CTA buttons (`682`/`870`).
  - Implemented timed/hover Neo-Brutalist onboarding hint popups (`SEARCH THIS PAGE CTRL+K` and `CHAT WITH PORTFOLIO`) with `30×28px` curved black SVG arrows in `public/js/onboarding-hints.js` (auto-showing once per session `>= 768px` at `1.5s`/`1.9s` for `5s`, clickable to open Search/Guide, `prefers-reduced-motion: reduce` non-sliding fallback), added the `160px` `#EFEBE0` behind-card `CODE` word (`"CO"` left of card, `"DE"` top half above top border, hidden `< 1024px`) inside `HeroSection.jsx`, and cropped all outer frame lines directly out of `public/Assets/profile/ayush-portrait.jpg` (`963×963`) so `<img>` fills the full card width cleanly with `object-cover object-top`.
  - Verified with `npm run lint`, `npm run build`, and headless Edge checks (`360×800`, `768×1024`, `1366×768`, `1536×864`, `1920×1080`) confirming full auto-show/dismiss/session-reload/hover/focus/click/`Ctrl+K` coverage, zero side lines or hair clipping at `1366×768` & `1920×1080`, `overlapsNav/Badge/Title: false`, `overflowX: false`, `"none"` reduced-motion transform, and `0` console errors.

---

### DAY 2 — Hero Section, Navigation & Personal Branding *(Completed — `7` commits `#60`–`#66`)*
- [x] Extract reusable Neo-Brutalist UI primitives (`NeoActionLink`, `SectionEyebrow`, `HeroActions`) where duplication exists across Hero/Sections (`b703ef8`, `269477e`).
- [x] Improve active-section scroll-spy highlighting (`aria-current="location"`) in desktop and mobile `Navbar` links (`387f198`).
- [x] Add accessible focus management (`Escape`, focus return to `#hamburger`, `inert` background & `Tab`/`Shift+Tab` focus trap) to the fullscreen mobile menu (`d840782`).
- [x] Add marquee `prefers-reduced-motion` single-track static fallback and delegated custom-cursor reduced-motion guard (`d8b9ab4`, `f9dfc80`).
- [x] Add `aria-live="polite"` resume download feedback and `scripts/verify_resume.mjs` static PDF integrity check (`269477e`).
- [x] Audit Hero & page `<section aria-labelledby>` / `<h2>` landmark hierarchy (`d8b9ab4`).

---

### DAY 3 — Non-Visual Engineering, Accessibility & Verification Restart on `deployment` *(Completed — `8` commits)*
- [x] Fix mobile timeline dot centering across `320px–1440px` without visual layout regressions (`695a14b`).
- [x] Add `scroll-margin-top: 5.5rem` clearance on below-fold anchors while preserving `#top` `scroll-mt-20` (`6a6990e`).
- [x] Add deterministic unique `id` fields across `EXPERIENCES` & `ACHIEVEMENTS` for stable React keys (`b70737e`).
- [x] Strengthen non-visual semantic HTML / ARIA landmark & `aria-labelledby` associations across `AboutSection`, `SkillsSection`, and `ExperienceSection` (`a9c7a27`).
- [x] Add automated portfolio data integrity & Design Freeze invariant script `scripts/verify_portfolio_data.mjs` (`77dc855`).
- [x] Add multi-viewport headless Chrome CDP regression check `scripts/verify_day3.mjs` covering `320px–1440px` and `prefers-reduced-motion` (`1952d3d`).
- [x] Complete Day 3 closure diff audit, `axe-core` WCAG 2.1 audit (`40` passes, `0` structural/ARIA violations; `2` pre-existing baseline contrast notes deferred under Design Freeze), and branch parity verification (`1e89a51` + closure docs).
- *(Previous UI additions `#72`, `#73`, `#74`, `#75`, `#78`, `#79` remain excluded per strict Design Freeze.)*

---

### DAY 4 — Project Engineering, Data Schemas, Accessibility & Tests on `deployment` *(Completed — `6` commits, Strict Design Freeze)*
- [x] Add verified intrinsic `imageWidth`/`imageHeight` dimensions (`1024×582`, `1280×800`, `800×450`, `1918×874`) to project schemas in `app/data/portfolio.js` (`1c1c37c`).
- [x] Extract pure `app/components/ProjectCard.jsx` component out of `ProjectsSection.jsx` (`77577a7`).
- [x] Add `aria-controls="additional-projects-panel"`, `aria-live="polite"` status text, `revealed` `.reveal.active` safety, `decoding="async"` + `width`/`height`, semantic `<ul>/<li><span>` tech lists, and `role="group"` link groups (`29b2d4e`).
- [x] Extend `scripts/verify_portfolio_data.mjs` to validate disk image headers, `tech` uniqueness, non-demo invariants (`student-predictor`, `srm-mail`), and factual bounds (`00208cf`).
- [x] Add `scripts/verify_day4.mjs` covering `320px–1440px` overflow/aspect/target checks, lazy image load on expand, Ctrl+K Search `"Doubly Linked Lists"` auto-expand, and `#projects` `axe-core` structural/ARIA rules (`d71a551`).
- *(Visible UI additions such as filter tabs, attribution pills, modals, or new fallback cards remain excluded per strict Design Freeze.)*

---

### DAY 5 — Achievements, Coding Profiles & Resume Integration *(2026-12-17 — Completed on `deployment` under strict Design Freeze, `5` Commits)*
- [x] Add `7000ms` `AbortController` fetch timeout, unmount abort cleanup, and 5-minute `sessionStorage` cache for GitHub API & contributions heatmap in `CodingStatsSection.jsx` (`8c41208`).
- [x] Add non-visual accessibility semantics: card `aria-labelledby` headings, `aria-live="polite"` GitHub status announcement, `role="img"` heatmap label, `role="status"` fallback, LeetCode focus list label, and Hero CTA `role="group"` (`f1fc832`).
- [x] Expand `scripts/verify_portfolio_data.mjs` with Achievement metadata/tagBg invariants, `CODING_PROFILES` exact handle/snapshot assertions, and `PROFILE.resumePath` `%PDF-` binary verification (`1cd58c1`).
- [x] Add `scripts/verify_day5.mjs` testing `out/` across `375px` & `1440px` with mocked live GitHub + cache reuse, `403` rate-limit snapshot fallback, 9 Achievements, `Download Resume` live feedback + HTTP `200`/`%PDF-`, and `#achievements` + `#coding-stats` `axe-core` audit (`1a68a8a`).
- *(Visible UI additions such as Credly/CodeChef verification links, Retry buttons, or Resume metadata modals remain excluded per strict Design Freeze.)*

---

### DAY 6 — Footer, Interactive Widgets & Animations *(2026-12-18 — Completed on `deployment` under strict Design Freeze, `6` Commits)*
- [x] Harden `ContactSection.jsx` with `10000ms` `AbortController` Web3Forms timeout + unmount timer cleanup, hidden `botcheck` honeypot guard, `autoComplete`, `aria-live="polite"` status/copy feedback (`15e6230`).
- [x] Improve `Footer.jsx` and `app/page.js`: `aria-label="Site footer"`, `<nav aria-labelledby="footer-nav-heading">`, WCAG Label-in-Name social `aria-label`s, initial rAF-throttled `#progressBar` sync, and `revealObs.unobserve()` on revealed elements (`291b392`).
- [x] Upgrade `public/js/search-widget.js` with `combobox`/`listbox`/`option`/`aria-activedescendant`, live result count status, `Tab`/`Shift+Tab` dialog focus trap, focus restoration, and `@media (prefers-reduced-motion: reduce)` guards (`5cf2715`).
- [x] Upgrade `public/js/assistant-widget.js` with `aria-expanded` trigger state, `Escape` close + focus return, `role="log" aria-live="polite"` transcript, and reduced-motion scroll guard (`72feea4`).
- [x] Add `scripts/verify_day6.mjs` testing `out/` across `375px` & `1440px` for validation focus, Web3Forms honeypot block & mocked `200`/`500` flows, Search focus trap/`ArrowDown`/`Escape`, Assistant query/`Escape`, Footer landmarks, `#progressBar`, and `axe-core` audit (`e3ead32`).
- *(Visible UI layout, touch-target padding, or copy changes remain excluded per strict Design Freeze.)*

---

### DAY 7 — Mobile, Tablet & Desktop Responsiveness, Accessibility & UI Refinement *(2026-12-20 — Completed Non-Visual Scope on `deployment` under strict Design Freeze, `4` Commits)*
- [x] Audit `scrollWidth <= innerWidth` (`0` overflow) across all 9 viewports (`320px`, `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`) and add `<header>` banner landmark, mobile/tablet dialog ARIA (`aria-haspopup`/`aria-controls`), hamburger `aria-hidden` spans, and yellow mobile-menu focus-visible rings in `app/components/Navbar.jsx` (`3c585f5`).
- [x] Broaden `:focus-visible` selectors (`select`, `summary`, `[tabindex]:not([tabindex="-1"])`) and switch `#mobile-menu` to `overflow-y: auto; overscroll-behavior: contain` in `app/globals.css` (`cc9260a`).
- [x] Add `scripts/verify_day7.mjs` testing all 9 viewports (`320px–1440px`), semantic landmarks (`header=1`, `nav>=2`, `main=1`, `footer=1`), `44×44px` mobile/corner widget trigger sizing, `#mobile-menu` `inert`/focus trap/`Escape` restoration, static `out/404.html`, `0` non-contrast full-document `axe-core` violations, plus advisory `color-contrast` (`2`) and `<44×44px` link/chip counts (`17392f3`).
- *(Deferred under strict Design Freeze unless explicitly approved: resizing `<44×44px` inline nav/footer/copy links or `#projects-heading`/`bg-neo-blue` palette contrast changes, and adding a custom Neo-Brutalist `app/not-found.js` UI.)*

---

### DAY 8 — SEO, Metadata, Open Graph, Performance & Asset Optimization *(2026-12-20 — Completed on `deployment` under strict Design Freeze, `6` Commits)*
- [x] Migrate `Space Grotesk` & `JetBrains Mono` to self-hosted `next/font/google` (`--font-space-grotesk`, `--font-jetbrains-mono`), eliminate `@next/next/no-page-custom-font` ESLint warning (`0` warnings/errors), remove `fonts.googleapis.com`/`fonts.gstatic.com` tags, add `cdn.jsdelivr.net` `preconnect`, and align Tailwind/widget font stacks (`aa5c27f`).
- [x] Single-source SEO metadata from `PROFILE`, add `robots` (`max-image-preview: large`), Open Graph `siteName`/`locale`/`type`, Person + WebSite `@graph` JSON-LD, and `<lastmod>2026-12-20</lastmod>` in `public/sitemap.xml` (`2490f3f`).
- [x] Add above-the-fold `<link rel="preload" as="image" href="/Assets/profile/ayush-portrait.jpg">` in `app/layout.js` and `fetchPriority="high"` + `decoding="sync"` on hero portrait `<img>` (`3692765`).
- [x] Extend `scripts/verify_portfolio_data.mjs` to validate `963×963` portrait dimensions, `1200×630` `og-image.png`, `favicon.svg`, `robots.txt`, and `sitemap.xml` (`d86484c`).
- [x] Add `scripts/verify_day8.mjs` verifying HTTP `200` SEO endpoints, `9` self-hosted `.woff2` assets, `0` Google Fonts links, JSON-LD `@graph`, `fetchPriority="high"`, `CLS` (`0` mobile / `0.0067` desktop), and zero console errors (`c56c4b0`).
- *(Next.js `/` First Load JS remains `108 kB`; lossless visual quality preserved without altering project image dimensions under Design Freeze.)*

---

### DAY 9 — Code Quality, Security, Link Verification, Browser Testing & Build Fixes *(2026-12-20 — Completed on `deployment` under strict Design Freeze, `4` Commits)*
- [x] Security hardening in widgets: pass `"noopener,noreferrer"` in `window.open` for Resume PDF inside `public/js/assistant-widget.js`, and replace raw `<`/`>` replacements with `escapeHtml()` + raw-token `highlight()` preventing HTML-entity corruption and XSS in `public/js/search-widget.js` (`b0cf577`).
- [x] Add `scripts/verify_links.mjs` checking all `13` live external URLs (`PROFILE.socials`, project GitHub & live demos, `CODING_PROFILES`, Remix Icon CDN CSS) with manual redirect inspection + bot-wall handling, and add `verify`, `verify:data`, `verify:links`, `verify:e2e` scripts to `package.json` (`5110f21`).
- [x] Add `scripts/verify_day9.mjs` verifying zero `.map` leaks and zero secret patterns across `21` exported `out/` HTML/JS files, zero legacy owner strings, `.env.local` gitignore/untracked status, `100%` `rel="noopener noreferrer"` coverage across `21` `target="_blank"` anchors, `23` valid `#anchor` targets, `0` local `>= 400` responses, XSS payload escaping, entity preservation, and `window.open` `"noopener,noreferrer"` (`5a4a902`).
- *(Deferred architectural notes: `npm audit --omit=dev` flags `next@14.2.35` / `postcss` / `source-map-js` server advisories requiring a breaking `next@16` major jump; static `output: "export"` mitigates runtime SSR/Image/Server-Action vectors cleanly, and `diabetes-prediction` Streamlit URL returns `303 -> share.streamlit.io/-/auth/` cookie redirect — preserved unmodified under Design Freeze.)*

---

### DAY 10 — Final QA, Live Verification, Release Decision & Documentation *(2026-12-20 — Completed on `deployment` under strict Design Freeze, `5` Commits)*
- [x] Add `scripts/verify_live.mjs` and `npm run verify:live` verifying live HTTPS assets (`/`, `/robots.txt`, `/sitemap.xml`, `/og-image.png`, `/favicon.svg`, `/Assets/Resume/Ayush_Shukla_Resume.pdf` `%PDF-`), zero console errors, `375px`/`1440px` rendering, and Vercel Preview SSO detection (`ecd8d83`).
- [x] Update `README.md` with local `.env.local` / `NEXT_PUBLIC_WEB3FORMS_KEY` setup, full `npm run verify*` suite docs, and `main` vs `deployment` branch governance (`4a73f72`).
- [x] Add `docs/DAY10_RELEASE_DECISION.md` documenting exact `main` (`df5468c` / `a9430c5`) vs `deployment` comparison, `git merge -s ours` ancestry/tree/contribution/Vercel technical analysis, and `.github/workflows/deploy.yml` prerequisites (`ceac71b`).
- [x] Eliminate React hydration timing race in `scripts/verify_day7.mjs` and pass full end-to-end `npm run verify` + `npm run verify:links` + `npm run verify:live` suite cleanly (`b2f6e41`).
- *(Deferred awaiting explicit owner decision: merging `deployment` into `main` (standard vs `-s ours`), and pushing `.github/workflows/deploy.yml` with `workflow` OAuth scope + `NEXT_PUBLIC_WEB3FORMS_KEY` GitHub Actions secret/variable.)*
