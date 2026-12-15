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

### DAY 3 — Education, CCC Internship Experience & Technical Skills *(Completed — `10` commits `#72`–`#81`)*
- [x] Enrich `EXPERIENCES` schema & `ExperienceSection` / `ExperienceCard` to cleanly distinguish formal internship certificates (`INT-05260726-367`) from participation certificates and resume-reported campus roles (`7f49c9e`, `e7bfb89`, `7e77c6d`).
- [x] Add expandable technical artifact/stack breakdowns for CCC *Student Readiness Score Engine* (`React`, `TypeScript`, `TanStack Router`, `TanStack Query`, `Recharts`, `shadcn/ui`, `Better Auth Client`, 7 API endpoints) with `Escape` collapse (`7f49c9e`, `e7bfb89`, `bd32512`).
- [x] Add clear academic coursework & semester context (`SRM University AP`, B.Tech CSE `2024–2028`, verified `CGPA 8.79`) below `WHO AM I ?` in `AboutSection` (`d8c24b7`).
- [x] Improve `SkillsSection` interactive domain filtering (`All Domains`, `Web & Backend`, `Languages & Core CS`, `ML & GenAI Study`), `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard focus, `Reset` control, item counts, and explicit `STUDY ONLY` disclaimer badge on *GenAI & Agentic AI* (`de3014f`, `46f9b92`).
- [x] Audit and fix mobile timeline alignment (`border-l-4` dot alignment centered at `0px` offset across `320px`, `375px`, `768px`, `1440px`) + section `scroll-margin-top` offsets + automated `scripts/verify_day3.mjs` smoke script (`c011b59`, `bd32512`).

---

### DAY 4 — Project Showcases: Rentie, FinDash, Academic Predictor & Verified Extras *(Target: ~9–11 commits)*
- Add category/stack filtering tabs (`All`, `Full-Stack`, `Machine Learning`, `Systems`) inside `ProjectsSection`.
- Upgrade `ProjectCard` into a structured showcase with explicit team-role vs. solo-author attribution pills and repo status notes.
- Create expandable project architecture modals/drawers (problem, core workflows, stack choices, repository structure) backed by verified repo facts.
- Add clean fallback UI for projects without a live demo (`Student Performance Predictor`, `SrmMail`) explaining dataset/CLI usage rather than hiding status.
- Refine FinDash, Rentie, Diabetes Prediction, and SrmMail card imagery sizing/captions and responsive grid layout.

---

### DAY 5 — Achievements, Certifications, Coding Profiles & Resume Integration *(Target: ~8–10 commits)*
- Add direct verification links on supported achievements (`Credly` URL for MongoDB Associate Developer, CodeChef certificate Drive URL) opened safely with `rel="noopener noreferrer"`.
- Improve `CodingStatsSection` fallback resilience: clearly distinguish live GitHub API/heatmap data from verified static snapshot numbers (`LeetCode 200+`, `CodeChef 200+ / Bronze Badge`) with explicit `aria-live` loading states.
- Add graceful retry / rate-limit fallback handling on GitHub contributions heatmap fetch and keyboard-scrollable heatmap container.
- Enhance `Ayush_Shukla_Resume.pdf` integration (dedicated resume summary modal or clean metadata badge showing resume edition/size).

---

### DAY 6 — Footer, Interactive Widgets & Animations *(Target: ~6–8 commits)*
- Verify `ContactSection` Web3Forms honeypot/spam protection and accessible status focus announcements alongside existing error/copy fallback.
- Refactor `public/js/search-widget.js` with arrow-key navigation (`ArrowUp`/`ArrowDown`/`Enter`), `aria-activedescendant`, and focus trap.
- Refactor `public/js/assistant-widget.js` keyboard handling, `Escape` close + focus return, and accurate project/experience prompt shortcuts.
- Polish `Footer.jsx` layout balance, touch targets, and scroll-reveal / progress-bar behavior in `app/page.js`.

---

### DAY 7 — Mobile, Tablet & Desktop Responsiveness, Accessibility & UI Refinement *(Target: ~9–11 commits)*
- Audit & fix layout overflow (`320px`, `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`) across all sections and floating widgets.
- Audit touch target minimum dimensions (`>= 44x44px`) on nav links, social badges, footer links, and search/assistant triggers.
- Enforce WCAG AA text/background contrast across yellow, pink, green, blue, and dark surface badges.
- Create custom Neo-Brutalist `app/not-found.js` matching static export (`output: "export"`).
- Audit semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and focus-visible states end-to-end.

---

### DAY 8 — SEO, Metadata, Open Graph, Performance & Asset Optimization *(Target: ~8–10 commits)*
- Eliminate `@next/next/no-page-custom-font` ESLint warning cleanly while keeping typography consistent across React and vanilla JS widgets.
- Optimize/compress `public/Assets/projects/*.png` and add explicit `width`/`height` dimensions to prevent image layout shifts.
- Refine `app/layout.js` Open Graph tags, canonical URLs, JSON-LD `Person` & `WebSite` schema, and `sitemap.xml` `lastmod` accuracy.
- Audit Remix Icon loading/subsetting or `preconnect` headers and measure Next.js `First Load JS` budget per route.

---

### DAY 9 — Code Quality, Security, Link Verification, Browser Testing & Build Fixes *(Target: ~9–11 commits)*
- Add lightweight data integrity check script verifying `app/data/portfolio.js` (no missing local files, valid URLs, required fields).
- Add Playwright/automated static-build smoke checks on exported `out/` (zero console errors, desktop/mobile screenshots, zero broken internal links, resume download `200`).
- Perform HTTP link check across all external profile/project URLs and remove or annotate dead third-party links cleanly.
- Audit static HTML/JS output for exposed secrets, `rel="noopener noreferrer"`, and CSP readiness, fixing every lint/build warning.

---

### DAY 10 — GitHub Pages Deployment, Final QA, Verification & Documentation *(Target: ~6–8 commits)*
- Verify `workflow` OAuth scope with owner, pass `NEXT_PUBLIC_WEB3FORMS_KEY` in GitHub Actions build env, and push `.github/workflows/deploy.yml` cleanly.
- Verify GitHub Pages workflow run (`actions/upload-pages-artifact`, `actions/deploy-pages`) builds and deploys `out/` cleanly to `https://ayushshukla45.github.io`.
- Run post-deploy live URL checks (HTML metadata, OG tags, favicon, `robots.txt`, `sitemap.xml`, Resume PDF download, responsive layout, zero console errors).
- Finalize `README.md`, `docs/DEVELOPMENT_PROGRESS.md`, `docs/COMMIT_ROADMAP.md`, and tag production release milestone.
