# Development Progress Log

**Owner:** Ayush Shukla (`ayushshukla45`)  
**Repository:** `https://github.com/ayushshukla45/ayushshukla45.github.io`  
**Target Site:** `https://ayushshukla45-github-io.vercel.app` (`main` production, frozen at `a9430c5` snapshot) / `https://ayushshukla45-github-io-git-deployment-ayush-02df.vercel.app` (`deployment` preview)  
**Active Development Branch:** `deployment` (`main` untouched at `df5468c`)  
**Last Updated:** 2026-12-16

---

## Overall Progress Toward ~100-Commit 10-Day Lifecycle

| Metric | Count / Status |
|---|---|
| **Baseline Commit (`ebeaa7a`)** | `1` |
| **Commits Created on Day 1 (`2026-12-12`)** | `14` (`#2` through `#15`) |
| **Pre-Day-2 Requirement Commits (`2026-12-12`)** | `44` (`#16`–`#18` Portrait & About; `#19`–`#22` Skills/Contact/Assistant; `#23`–`#24` Rentie poster; `#25`–`#26` Web3Forms & location copy; `#27`–`#28` ProjectCard frame; `#29`–`#30` Editorial Hero + About card; `#31`–`#34` Hero polish & restored animated geometric accents; `#35`–`#36` Hero proportions & hover-only tooltips; `#37`–`#39` Shared `1400px` grid, `480px` portrait alignment, unified `2px`/`5px` tokens & `< 1024px` collapse; `#40`–`#41` Full-viewport Hero, yellow intro box, blue divider, outer-gutter decos, kerning & colorized profile buttons; `#42`–`#43` Larger widget icons, balanced blue/pink Hero blocks & animated blue marquee between Hero and About; `#44`–`#45` `520px` grid, exact spacings `24/8/32/28px`, `32px`/`clamp(64px,7.5vw,136px)` typography, `720px` bio & corner shape rules; `#46`–`#47` Remove pink corner circle; `#48`–`#49` Restore faint `BUILD` watermark; `#50`–`#51` Final 4 Hero fixes; `#52`–`#53` Pink circle behind card via `isolation: isolate` & full-shoulder portrait; `#54`–`#55` Proportional `68px` pink corner circle & borderless `1:1` portrait crop; `#56`–`#57` Timed/hover onboarding hint popups & behind-card `CODE` word; `#58`–`#59` Cropped `963×963` borderless portrait asset & full-card `object-cover object-top`) |
| **Day 2 Commits (`2026-12-13`)** | `7` (`#60` `b703ef8` Shared `NeoActionLink` & `SectionEyebrow`; `#61` `387f198` Navbar scroll-spy `aria-current`; `#62` `d840782` Mobile menu focus trap, `inert` isolation & `Escape` restore; `#63` `269477e` `HeroActions` resume `aria-live` feedback & `verify_resume.mjs`; `#64` `d8b9ab4` Section `aria-labelledby` landmarks & reduced-motion single-track marquee; `#65` `f9dfc80` Delegated hover cursor & reduced-motion guard; `#66` `05fb378` Day 2 docs & verification closure) |
| **Post-Day-2 Independent Website Changes (`2026-12-13`–`14`, excluded from ~100 target)** | `5` (`#67` `a957b07` CCC Top 18/95 Certificate of Merit; `#68` `2b733d4` Neo-Red HACKX badge contrast fix; `#69` `c5c8dd8` Product Matters 5.0 IIT Guwahati certification 3×3 grid; `#70` `59e9369` Sky-cyan HACKX tint, IIT Guwahati pill & dashed credential footer; `#71` `a9430c5` Remove external CodeChef badge certificate link) |
| **Day 3 Restart Commits on `deployment` (`2026-12-15`, strict Design Freeze)** | `8` (`695a14b` Mobile timeline dot axis alignment; `6a6990e` Below-fold anchor scroll-margin clearance; `b70737e` Deterministic `EXPERIENCES`/`ACHIEVEMENTS` IDs; `a9c7a27` Non-visual ARIA landmark/heading/list semantics; `77dc855` `verify_portfolio_data.mjs` schema/asset/Design-Freeze invariants; `1952d3d` `verify_day3.mjs` multi-viewport CDP regression suite; `1e89a51` Day 3 restart tracking; `ecd6f1e` Day 3 closure `axe-core` & parity audit log) |
| **Day 4 Commits on `deployment` (`2026-12-16`, strict Design Freeze)** | `6` (`1c1c37c` Intrinsic project image dimensions; `77577a7` Pure `ProjectCard` extraction; `29b2d4e` `aria-controls`, semantic `<ul>/<li><span>` tech lists, `decoding="async"`, and reveal-active safety; `00208cf` Disk image header & project invariant assertions; `d71a551` `verify_day4.mjs` multi-viewport, Search auto-expand & `#projects` `axe-core` suite; Day 4 docs closure) |
| **Day 5 Commits on `deployment` (`2026-12-17`, strict Design Freeze)** | `5` (`8c41208` GitHub API/heatmap `7000ms` timeout, abort cleanup & 5-min `sessionStorage` cache; `f1fc832` CodingStats `aria-labelledby`/`aria-live`/`role="img"`/`role="status"` & Hero CTA `role="group"`; `1cd58c1` `verify_portfolio_data.mjs` Achievement/Profile/Resume `%PDF-` checks; `1a68a8a` `verify_day5.mjs` headless CDP cache/fallback/`axe-core`/resume suite; Day 5 docs closure) |
| **Day 6 Commits on `deployment` (`2026-12-18`, strict Design Freeze)** | `6` (`15e6230` Contact Web3Forms `10s` timeout, honeypot & copy ARIA; `291b392` Footer nav/profile ARIA & rAF scroll/reveal unobserve; `5cf2715` Search combobox/listbox, focus trap & return; `72feea4` Assistant `Escape` close, `aria-expanded` & `role="log"`; `e3ead32` `verify_day6.mjs` headless CDP suite; Day 6 docs closure) |
| **Day 8 Commits on `deployment` (`2026-12-20`, strict Design Freeze)** | `6` (`aa5c27f` Self-hosted `next/font/google` & zero lint warnings; `2490f3f` Person+WebSite JSON-LD `@graph`, `robots`/OG tags & `sitemap.xml` `lastmod`; `3692765` Hero portrait `preload`, `decoding="sync"` & `fetchPriority="high"`; `d86484c` `verify_portfolio_data.mjs` OG/favicon/robots/sitemap checks; `c56c4b0` `verify_day8.mjs` headless SEO/WOFF2/CLS suite; `1483f60` Day 8 docs closure) |
| **Day 7 Non-Visual Commits on `deployment` (`2026-12-20`, strict Design Freeze; caught up after Day 8 per `day 7 start we missed`)** | `4` (`3c585f5` `<header>` landmark, mobile/tablet dialog ARIA & yellow mobile-menu focus rings; `cc9260a` Broad `:focus-visible` selectors & `#mobile-menu` scroll containment; `17392f3` `verify_day7.mjs` 9-viewport, landmark, mobile-menu trap & full-document `axe-core` suite; `0585205` Day 7 docs closure) |
| **Day 9 Commits on `deployment` (`2026-12-20`, strict Design Freeze)** | `4` (`b0cf577` Widget `noopener,noreferrer` `window.open` & entity-safe `escapeHtml` search hardening; `5110f21` Live `13`-URL `verify_links.mjs` & `npm run verify*` scripts; `5a4a902` `verify_day9.mjs` secret/map/hash-link/XSS/security suite; `03ad585` Day 9 docs closure) |
| **Day 10 Commits on `deployment` (`2026-12-20`, strict Design Freeze)** | `5` (`ecd8d83` Live HTTPS QA script `verify_live.mjs` & `verify:live`; `4a73f72` `README.md` setup, QA commands & branch guide; `ceac71b` `DAY10_RELEASE_DECISION.md` comparison & `ours` strategy analysis; `b2f6e41` `verify_day7.mjs` deterministic hydration wait; Day 10 closure docs) |
| **Core 10-Day Roadmap Progress (`Days 1–10`)** | **`65` / `~100`** (`14` Day 1 + `7` Day 2 + `8` Day 3 + `6` Day 4 + `5` Day 5 + `6` Day 6 + `6` Day 8 + `4` Day 7 + `4` Day 9 + `5` Day 10 on `deployment`) |
| **Independent Website Changes *(excluded from ~100 target)*** | `49` (`44` Pre-Day-2 + `5` Post-Day-2) |
| **Total Commits on `deployment`** | `115` (`1` baseline + `65` roadmap + `49` independent) |
| **Active Stage Completed** | **DAY 10 — Final QA, Live Verification, Documentation & Branch Release Decision Ready (`deployment`; `main` Untouched)** (`2026-12-20`) |

---

## DAY 1 Report — Repository Cleanup, Factual Corrections, Config & Architecture *(2026-12-12)*

### Planned Day 1 Scope
1. Preserve initial baseline commit (`ebeaa7a`) and verify `main` remote integrity.
2. Remove all 63 original-owner personal assets without affecting live portfolio references.
3. Configure Next.js static export (`output: "export"`), ESLint, and project package identity.
4. Integrate verified Ayush Shukla resume PDF and cleaned project visuals.
5. Apply factual audit corrections across `portfolio.js`, `assistant-widget.js`, `ProjectsSection.jsx`, and `student-predictor-card.svg`, removing `Coding-skill-project`.
6. Separate monolithic page code into modular React section components, Neo-Brutalist stylesheet, SEO metadata/files, and personalized client widgets.
7. Align documentation (`README.md`, `docs/COMMIT_ROADMAP.md`, `docs/DEVELOPMENT_PROGRESS.md`) to the 10-day engineering schedule.

### Completed Day 1 Commits (Verified on `origin/main`)

| # | Commit Hash | Message | Verification |
|---|---|---|---|
| 1 | `ebeaa7a` | Initial portfolio setup *(pre-existing baseline)* | Preserved untouched on `origin/main` |
| 2 | `5b4d842` | `chore(assets): remove original owner resume, logos, and image assets` (63 files) | `0` leftover references; `next build` passed |
| 3 | `5da1265` | `chore(config): configure Next.js static export, ESLint, and package metadata` | `npm run lint` & `npm run build` passed |
| 4 | `43c5ca5` | `chore(assets): add verified Ayush Shukla resume PDF and project media` | Removed `stock-optimizer-card.svg`; `npm run build` passed |
| 5 | `76b1eb4` | `feat(data): add verified Ayush Shukla portfolio data module with audit corrections` | Audit corrections verified; lint & build passed |
| 6 | `8d37643` | `style(ui): refine Neo-Brutalist design system, responsive rules, and reduced motion` | `npm run lint` & `npm run build` passed |
| 7 | `2e15f59` | `feat(layout): implement responsive navbar and hero landing section` | `npm run lint` & `npm run build` passed |
| 8 | `86ebc2b` | `feat(sections): add About and categorized Technical Skills sections` | `npm run lint` & `npm run build` passed |
| 9 | `ebd20ff` | `feat(sections): add Experience timeline, verified Achievements, and Projects showcase` | `npm run lint` & `npm run build` passed |
| 10 | `f9bd939` | `feat(sections): add Coding Stats, Contact actions, and Footer` | `npm run lint` & `npm run build` passed |
| 11 | `0562623` | `refactor(app): replace monolithic page with modular section composition` | `npm run lint` & `npm run build` passed |
| 12 | `014b56e` | `feat(widgets): personalize search, onboarding hints, and rule-based assistant widgets` | Assistant facts updated; lint & build passed |
| 13 | `9755414` | `feat(seo): configure Ayush Shukla metadata, JSON-LD schema, favicon, OG image, robots, and sitemap` | `npm run lint` & `npm run build` passed |
| 14 | `9642280` | `docs: update README and add development progress and commit roadmap` | `npm run lint` & `npm run build` passed |
| 15 | `53e0bad` | `docs: structure 10-day engineering roadmap and Day 1 completion log` | `npm run lint`, `npm run build` & `out/` verified |

---

## Dynamic Requirements & Roadmap Updates

### Requirement #1 — Personal Portrait & Complete About Section Redesign *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Add black-and-white illustrated portrait (`1024x1024`), preserve pure B&W 1:1 aspect ratio inside black/white/yellow Neo-Brutalist academic card (`CGPA: 8.79`, `DEGREE: B.Tech CSE`, `INSTITUTE: SRM University, Andhra Pradesh`, `TERM: Aug 2024 – May 2028`), and rebuild right column to match `/// ABOUT_ME` + `WHO AM I?` with 3-line desktop intro, yellow-highlighted `intuition`, and 3 purple-accented statements.
- **Affected Files:** `public/Assets/profile/ayush-portrait.jpg`, `app/data/portfolio.js`, `app/components/AboutSection.jsx`, `docs/COMMIT_ROADMAP.md`, `docs/DEVELOPMENT_PROGRESS.md`.
- **Commits Added:**
  - `#16` (`2eee0e6`): `chore(assets): add Ayush Shukla black-and-white illustrated portrait`
  - `#17` (`1a35bfe`): `feat(about): redesign About section with B&W portrait and WHO AM I? layout`
  - `#18` (`6c0612c`): `docs: record About section redesign and update Day 2 roadmap`
- **Verification:** `npm run lint` passed, `npm run build` passed, and headless Edge checks confirmed `0` console errors, `0` horizontal overflow (`scrollWidth <= innerWidth`), `1024x1024` 1:1 portrait rendering, and 3-line desktop intro alignment (`1280px` & `1440px`) plus responsive mobile (`360px`) & tablet (`768px`) wrapping.

### Requirement #2 — Skills Alignment, Contact Email Validation/Fallback & Assistant `ONLINE` Status *(2026-12-12, Pre-Day-2)*
- **Requested Scope:**
  - Fix uneven bottom-anchored spacing inside `SkillsSection` (`Core CS & Dev Tools`, `GenAI & Agentic AI`, and sibling cards) while preserving `LEARNING_TOPICS` + `"Theoretical coursework & active exploration"` note.
  - Harden `ContactSection` validation (`name`, `email`, `message` trimming, special-character encoding, `mailto:urayushshukla@gmail.com` trigger, clickable draft & Copy Draft fallbacks, honest delivery notice, and working email COPY button).
  - Replace `NO AI` indicator in `public/js/assistant-widget.js` with `ONLINE` beside a smooth pulsing green dot respecting `prefers-reduced-motion`.
- **Affected Files:** `app/components/SkillsSection.jsx`, `app/components/ContactSection.jsx`, `public/js/assistant-widget.js`, `docs/COMMIT_ROADMAP.md`, `docs/DEVELOPMENT_PROGRESS.md`.
- **Commits Added:**
  - `#19` (`845de98`): `fix(skills): align category headers, dividers, and tag grids in SkillsSection`
  - `#20` (`8ece027`): `fix(contact): harden validation, mailto encoding, and email draft fallbacks`
  - `#21` (`33f1d92`): `feat(assistant): replace NO AI badge with pulsing ONLINE indicator and reduced-motion rule`
  - `#22` (`b84a09d`): `docs: record Pre-Day-2 Skills, Contact, and Assistant updates`
- **Verification:** `npm run lint`, `npm run build`, and automated headless Edge CDP verification passed: uniform `68px` tablet/desktop header bars across all 6 skill cards (`0` overflow across `360px`/`768px`/`1440px`), invalid/empty Contact submissions blocked with focus & `aria-invalid`, valid trimmed/special-char submission generated accurate `mailto:urayushshukla@gmail.com` draft + `COPY` verification, `ONLINE` dot (`rgb(51, 255, 87)`, `8px×8px`, `assistant-online-pulse`) disabled under `prefers-reduced-motion: reduce`, and `0` console errors.

### Requirement #3 — Rentie Poster Screenshot Replacement *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Replace `public/Assets/projects/rentie.png` with the user-supplied `Rentie Summer 2026` storefront poster (`1024×582`), update `app/data/portfolio.js` `image` and `imageAlt`, and remove the obsolete `rentie.png`.
- **Commits Added:**
  - `#23` (`8fbf511`): `chore(projects): replace Rentie poster image with Rentie Summer 2026 screenshot`
  - `#24` *(this commit)*: `docs: log Rentie poster update in progress report and roadmap`
- **Verification:** `npm run lint`, `npm run build`, static export check (`out/Assets/projects/rentie.jpg` present, `rentie.png` absent), and headless Edge verification (`complete: true`, `1024×582`) passed.

### Requirement #4 — Web3Forms JSON Submission & Contact Location Copy Fix *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Switch `ContactSection.jsx` from `mailto:` fallback to direct Web3Forms JSON API (`https://api.web3forms.com/submit`) using `NEXT_PUBLIC_WEB3FORMS_KEY` stored in gitignored `.env.local` (with `.env.example` template), update submit CTA to `"SEND MESSAGE"` / disabled `"SENDING..."`, reset form only on `data.success === true`, show error + `urayushshukla@gmail.com` copy fallback on failure or missing key, and fix left-panel location copy to `"SRM University, Andhra Pradesh, India"`.
- **Commits Added:**
  - `#25` (`bfe4fc7`): `feat(contact): integrate Web3Forms JSON submission and fix location copy`
  - `#26` *(this commit)*: `docs: log Web3Forms integration in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`, `.env.local` loaded), `.env.local` confirmed gitignored (`git status`), and headless Edge mocked Web3Forms verification confirmed `"SENDING..."` disabled state, `POST` JSON payload format, error + copy fallback on failure, form reset on `data.success === true`, clean location text, and `0` console errors.

### Requirement #5 — Project Card Frame & Poster Presentation Refinement *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Match `ProjectCard` frame proportions and layout inside [ProjectsSection.jsx](app/components/ProjectsSection.jsx) to the Neo-Brutalist reference card (`aspect-video` frame with white border, no corner overlay covering Rentie logo/model, symmetric 2-column grid instead of spanning full width, and stacked square green GitHub + yellow External Link action buttons on the right).
- **Commits Added:**
  - `#27` (`b664668`): `style(projects): match ProjectCard poster frame and action buttons to Neo-Brutalist layout`
  - `#28` *(this commit)*: `docs: log ProjectCard frame update in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`1440px` `620px` cards / `568×318` posters; `360px` `328px` cards / `284×158` posters; `0` horizontal overflow) passed.

### Requirement #6 — Editorial Two-Column Hero & Streamlined `WHO AM I?` Card *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Redesign Hero (`HeroSection.jsx`) into an editorial two-column split featuring left-aligned availability pill, prominent `AYUSH SHUKLA` display name, `SOFTWARE` + stroked `DEVELOPER` H1, airy monospaced summary, and compact CTA row alongside the framed B&W portrait + `DEV_ID // 2028` academic card on the right; convert `#about` (`AboutSection.jsx`) into a sleek horizontal two-column `WHO AM I?` card (`WHO AM I?` + bordered profile links on left, 3-line yellow-highlighted `intuition` intro + purple vertical-bar quotes on right) followed by the blue ticker band; clamp mobile `.hero-title` cleanly in `globals.css`.
- **Commits Added:**
  - `#29` (`d505de3`): `feat(ui): redesign Hero as two-column editorial split with portrait card and streamline About card`
  - `#30` *(this commit)*: `docs: record Hero and About editorial layout update`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks across `320px`, `360px`, `768px`, `1280px`, and `1440px` (`0` console errors, `0` horizontal overflow, clean portrait rendering, no margin collision at `1280px`+, Hero + About framed together cleanly above the fold on desktop).

### Requirement #7 — Hero Visual Cleanup, Intro Readability Box & CTA Polish *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Remove floating blue square, floating pink circle, and faint `BUILD` watermark from `HeroSection.jsx`; wrap Hero intro in a crisp white container (`px-4 py-3`, `border-l-4 border-neo-yellow`) containing the `REACT · TYPESCRIPT · PYTHON · SCIKIT-LEARN · MERN` uppercase monospace stack line; verify tactile hover/active states and `focus-visible` outlines on the 3 Hero CTAs and 4 `WHO AM I?` social buttons.
- **Commits Added:**
  - `#31` (`c9e335a`): `style(hero): remove visual clutter, box intro with yellow accent, and refine CTA tactile states`
  - `#32` *(this commit)*: `docs: log Hero polish pass in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`375px`, `1280px`, `1440px`) confirmed `decoCount: 0`, `hasBuildWatermark: false`, crisp yellow left border + solid white intro card, `outlineCheck: true` across all 3 Hero CTAs and 4 About buttons, `0` horizontal overflow, and `0` console errors.

### Requirement #8 — Restore Animated Blue Square, Pink Circle & `BUILD` Watermark *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Restore the bouncing rotated blue square (`animate-bounce`), pulsing pink circle (`animate-pulse`), and faint `BUILD` background watermark behind the Hero portrait card while preserving the solid white yellow-accented intro container, tech stack line, and tactile button states. Added safe desktop gutter padding (`lg:px-16 min-[1440px]:px-4`) so animated edge shapes stay collision-free at `1280px` and `1440px`.
- **Commits Added:**
  - `#33` (`590f83b`): `style(hero): restore animated blue square, pink circle, and BUILD watermark with safe gutter clearance`
  - `#34` *(this commit)*: `docs: log restored Hero geometric animations in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`375px`, `1280px`, `1440px`) verified `decoCount: 2`, `hasBuildWatermark: true`, clean left/right gutter clearance (`1280px` & `1440px`), `0` horizontal overflow, and `0` console errors.

### Requirement #9 — Tightened Hero Proportions & Hover/Focus Widget Tooltips *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Move Hero into `max-w-6xl mx-auto grid-cols-1 lg:grid-cols-12 gap-8 items-center`, scale `AYUSH SHUKLA` (`text-2xl sm:text-3xl lg:text-4xl font-bold`) and `SOFTWARE DEVELOPER` (`text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] leading-[0.92]`), pull the `max-w-[360px]` portrait card inward (`lg:ml-2`) for balanced column spacing above the fold on `1280×800` and `1440×900`, and convert floating `SEARCH PORTFOLIO (CTRL+K)` and `PORTFOLIO QUICK GUIDE` hints in `public/js/onboarding-hints.js` into hover/focus-only tooltips so `WHO AM I?` remains unobstructed.
- **Commits Added:**
  - `#35` (`fd6a039`): `style(hero): tighten 12-col proportions above the fold and convert widget hints to hover/focus tooltips`
  - `#36` *(this commit)*: `docs: log Hero tightening and hover-only widget tooltips in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`375×812`, `1280×800`, `1440×900`) verified `fitsAboveFold: true` (`heroBottom: 632`), `gapGridCols: 32`, `gapIntroToCard: 123` (down from `216px`), `tipsHiddenAtRest: true`, `overflowX: false`, and `0` console errors.

### Requirement #10 — Shared `1400px` Layout Grid, `480px` Portrait Stretch & Unified Borders/Shadows *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Align Navbar, Hero, and `WHO AM I?` About card inside one shared `max-w-[1400px] mx-auto px-8` container; switch desktop Hero grid to `lg:grid-cols-[minmax(0,1fr)_480px] gap-6 lg:gap-x-16 items-stretch` with `clamp(64px, 8vw, 144px)` (`line-height: 0.95`) so badge-to-card top (`112px`) and CTA-to-card bottom (`712px`) align while reordering `< 1024px` to place the portrait directly after the headline; restyle `AYUSH SHUKLA` (`text-xl sm:text-2xl tracking-[0.18em]`), render plain `max-w-[60ch]` bio + tech stack without bio card/stripe/shadow, zoom/crop portrait (`scale-[1.06] object-[50%_18%]`) inside `overflow-hidden` to hide the inner image border cleanly, remove the `BUILD` watermark while keeping the wide-gutter animated blue square & pink circle (`2xl:block motion-reduce:animate-none`), standardize `border-2 border-[#111]` + `shadow-[5px_5px_0_#111]`, collapse the navbar into hamburger + search/guide buttons below `1024px`, and keep fixed corner triggers (`min-[1440px]:flex`) outside the `1400px` content zone.
- **Commits Added:**
  - `#37` (`565e7f6`): `style(hero,nav,about): unify 1400px grid, clamp headline, align portrait card, and collapse nav below 1024px`
  - `#38` (`b0776f4`): `style(widgets): unify 2px 5px-shadow styling and keep corner buttons clear of content below 1440px`
  - `#39` *(this commit)*: `docs: log shared 1400px Hero/Nav/About layout refinement in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`360×800`, `768×1024`, `1024×800`, `1440×900`, `1920×1080`) verified `overflowX: false`, `h1OverflowsCol: false` (`37.8px`–`144px`), `badgeTop === cardTop === 112` and `ctasBottom === cardBottom === 712` (`1024px`–`1920px`), `navHamburgerVisible: true` at `360`/`768` and `false` at `>= 1024`, `cornerBtnOverlapsContent: false`, and `0` console errors.

### Requirement #11 — Full-Viewport Hero, Yellow Intro Box, Blue Divider, Kerning & Colorized Profile Buttons *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Scale `AYUSH SHUKLA` (`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight`) with tight `leading-[0.92]` on `SOFTWARE DEVELOPER`; restore the yellow Neo-Brutalist intro box (`bg-[#FFF04B] border-[2.5px] border-black shadow-[5px_5px_0_#000] px-5 py-4`) containing bio + tech stack; apply `mt-20 min-h-[calc(100vh-80px)] flex items-center` + immediate initial visibility (`opacity: 1`) on Hero so `1280×800` & `1440×900` show only Navbar + Hero above the fold and `WHO AM I ?` below the fold; insert the full-width blue divider bar (`h-3 bg-[#2563EB] border-y-2 border-black`); restrict decorative geometric shapes strictly to `>= 1600px` outer negative space clear of corner buttons (`bottom-28 right-8`); add `?` kerning (`ml-1.5`) in `WHO AM I ?`; and colorize GitHub (`bg-black text-white`), LinkedIn (`bg-[#2563EB] text-white`), LeetCode (`bg-[#FFF04B] text-black`), and CodeChef (`bg-[#4ADE80] text-black`) buttons.
- **Commits Added:**
  - `#40` (`b3b37f0`): `style(hero,about): apply 7 full-viewport, yellow intro box, blue divider, kerning, and colorized profile refinements`
  - `#41` *(this commit)*: `docs: log Hero full-viewport, divider, kerning, and profile button refinements in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`375×812`, `1280×800`, `1440×900`, `1680×950`) verified `heroRectBottom === 800` at `1280×800`, `heroRectBottom === 900` at `1440×900`, `aboutBelowFold: true` across all viewports, `decoOverlaps: false`, `overflowX: false`, `heroOpacity: "1"`, and `0` console errors.

### Requirement #12 — Larger Search/Guide Icons, Balanced Blue/Pink Blocks & Animated Divider *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Enlarge corner Search & Quick Guide buttons to `w-12 h-12` (`text-2xl` icons) in `public/js/search-widget.js` & `public/js/assistant-widget.js` and match `< 1440px` Navbar button sizing (`w-11 h-11 text-xl` mobile, `px-3 py-1.5 text-base` desktop); position the floating animated blue square & pink circle visibly on the front page (`xl:` open negative space between badge/headline and portrait card, moving to `-left-20` / `-right-20` outer gutters at `1560px+`); remove the static thin blue bar before `WHO AM I ?` and place the scrolling animated blue marquee bar directly between the Hero front page and `WHO AM I ?` in `app/components/AboutSection.jsx`.
- **Commits Added:**
  - `#42` (`f30c141`): `style(hero,nav,widgets): enlarge search/guide icons, place blue & pink blocks in negative space, and move blue marquee between Hero and About`
  - `#43` *(this commit)*: `docs: log larger widget buttons, blue/pink Hero placement, and marquee transition in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`375×812`, `1280×800`, `1440×900`, `1680×950`) verified clean negative-space placement visually across all viewports, `aboutBelowFold: true`, `overflowX: false`, and `0` console errors.

### Requirement #13 — `520px` Hero Grid, Exact Vertical Spacings & Corner Shape Placement *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Align Nav, Hero, and About (`px-8` + `max-w-[1400px] mx-auto`); switch desktop Hero grid to `lg:grid-cols-[minmax(0,1fr)_520px] gap-8 lg:gap-16 items-center` with single vertically centered flex-col left column (`contents` `< 1024px` so photo sits after title) and exact spacing (`24px` badge->name, `8px` name->title, `32px` title->bio, `28px` bio->buttons); set `AYUSH SHUKLA` to `32px` and `.hero-title` to `clamp(64px, 7.5vw, 136px)` (`line-height: 0.95`) on `1024px+`; cap both title and bio box at `max-w-[720px]`; unify `border-2 border-[#111]` and `shadow-[5px_5px_0_#111]`; place `48px` (`32px` `< 1024px`) bouncing blue square at Hero left edge `24px` above badge; place `72px` (`32px` `< 1024px`) pulsing pink circle half outside photo card's bottom-right corner (`-bottom-9 -right-9` / `-bottom-4 -right-4`).
- **Commits Added:**
  - `#44` (`5547c5c`): `style(hero,about): enforce 520px grid, exact vertical spacings, 32px/136px typography, and corner shape placement`
  - `#45` *(this commit)*: `docs: log 520px Hero grid, exact spacing, and corner shape refinement in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`360×800`, `768×1024`, `1366×768`, `1920×1080`) verified `navWidth === heroGridWidth === aboutBoxWidth` (`296`, `689`, `1287`, `1400`), `overflowX: false`, `h1OverflowsCol: false`, exact spacings (`24/8/32/28`), `pinkOverlapsFooterText: false`, `pinkOverlapsChatBtn: false`, `blueBelowNav: true`, `REDUCED_MOTION` (`"none"`), and `0` console errors.

### Requirement #14 — Remove Pulsing Pink Corner Circle *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Remove the pulsing pink corner circle from the bottom-right corner of the portrait card in `app/components/HeroSection.jsx` (and restore balanced symmetric card footer padding `px-4 py-3`) so the green Quick Guide corner trigger remains unobstructed at `1536×864` / Windows scaled viewports while preserving the rest of the Hero layout.
- **Commits Added:**
  - `#46` (`07c59e9`): `style(hero): remove pulsing pink corner circle from portrait card to keep corner guide button unobstructed`
  - `#47` *(this commit)*: `docs: log pink corner circle removal in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and static build output served cleanly on `http://localhost:3000/`.

### Requirement #15 — Restore Faint `BUILD` Watermark Between Hero Columns *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Restore the subtle background `BUILD` watermark in the open upper-middle space between the left headline column and right portrait card (`hidden lg:block absolute top-8 right-[540px] xl:right-[555px] text-7xl xl:text-8xl font-black tracking-tighter uppercase text-[#111] opacity-[0.06] select-none pointer-events-none z-0`) in `app/components/HeroSection.jsx`, keeping `z-10` on both foreground columns so text and cards sit cleanly above it.
- **Commits Added:**
  - `#48` (`30d0392`): `style(hero): restore subtle BUILD watermark between headline stack and portrait card`
  - `#49` *(this commit)*: `docs: log BUILD watermark restoration between Hero columns in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`1536×820`, `1920×1080`) verified `BUILD` positioned cleanly in open negative space between columns with `0` console errors.

### Requirement #16 — Final 4 Hero Fixes (`BUILD` Removal, `72px` Pink Corner Circle, Stretched Portrait Alignment & `40px` Blue Square) *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Remove the `BUILD` watermark; restore the pulsing `72px` pink circle half outside the portrait card's bottom-right corner (`pointer-events-none`); set Hero grid to `items-stretch` and make the portrait image flex (`aspect-auto lg:flex-1 lg:min-h-0`, `lg:absolute lg:inset-0 object-cover object-top`) so card top aligns with the internship badge and card bottom aligns with CTA buttons; set the bouncing blue square to `40px` (`w-10 h-10`) at left edge `24px` above badge.
- **Commits Added:**
  - `#50` (`7cf4f08`): `style(hero): remove BUILD, restore 72px pink corner circle, stretch photo card to badge/buttons, and size blue square to 40px`
  - `#51` *(this commit)*: `docs: log final 4 Hero fixes in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`1366×768`, `1920×1080`, plus `360×800`, `768×1024`) verified `badgeTop === photoTop` (`166`/`290`) and `ctasBottom === photoBottom` (`682`/`870`), `blueSize: 40`, `blueBelowNav: true`, `pinkSize: 72`, `pinkOverlapsFooterText: false`, `pinkOverlapsChatBtn: false`, `overflowX: false`, `REDUCED_MOTION: "none"`, and `0` console errors.

### Requirement #17 — Behind-Card `110px` Pink Circle & Full-Shoulder Portrait (`object-contain`) *(2026-12-12, Pre-Day-2)*
- **Requested Scope:** Wrap the portrait card inside a `relative isolate` container, place the pulsing `110px` pink circle behind the solid white `z-[1]` card (`-right-[44px] -bottom-[44px] z-0 pointer-events-none`) so only its outer crescent appears cleanly behind the card without touching footer text or the chat button, and render the full portrait (top curls through shoulders) via `object-contain object-bottom` inside a centered `aspect-square` container (`scale-[1.06] [clip-path:inset(3.5%)]` on white) while keeping exact card stretch height.
- **Commits Added:**
  - `#52` (`95b357d`): `style(hero): move 110px pink circle behind solid white card via isolation and fit full portrait with object-contain`
  - `#53` *(this commit)*: `docs: log behind-card pink circle and full-shoulder portrait fit in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`1366×768` and `1920×1080`, plus `360×800`, `768×1024`) verified `badgeTop === photoTop` (`166`/`290`), `ctasBottom === photoBottom` (`682`/`870`), `pinkSize: 110`, `pinkOverlapsFooterText: false`, `pinkOverlapsChatBtn: false`, `overflowX: false`, `REDUCED_MOTION: "none"`, clean hair/shoulder crop with zero inner border lines, and `0` console errors.

### Requirement #18 — Proportional `68px` Pink Corner Circle & Seamless Borderless Portrait Crop *(2026-12-13, Pre-Day-2)*
- **Requested Scope:** Scale down the behind-card pulsing pink circle from `110px` (`-44px`) to a proportional `68px` (`w-[68px] h-[68px] -right-[26px] -bottom-[26px]` desktop, `w-12 h-12 -right-5 -bottom-5` mobile) to balance the `40px` blue square and `48px` corner action triggers; wrap the portrait `<img>` in a `1:1` `aspect-square overflow-hidden` box (`scale-[1.06] object-cover object-bottom` on white) so the side border lines of the source illustration are cropped cleanly while keeping full hair and full shoulders visible.
- **Commits Added:**
  - `#54` (`e0d3c61`): `style(hero): proportion pink corner circle to 68px and clean 1:1 portrait crop without side lines`
  - `#55` *(this commit)*: `docs: log proportional 68px pink circle and borderless 1:1 portrait crop in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks across all 5 viewports (`360×800`, `768×1024`, `1366×768`, `1536×795`, `1920×1080`) verified `pinkSize: 68`/`48`, `pinkOverlapsChatBtn: false` across ALL 5 viewports including `1536×795`, `pinkOverlapsFooterText: false`, `overflowX: false`, `REDUCED_MOTION: "none"`, seamless side-line-free portrait crop, and `0` console errors.

### Requirement #19 — Timed/Hover Onboarding Hint Popups & Behind-Card `CODE` Word *(2026-12-13, Pre-Day-2)*
- **Requested Scope:** Update `public/js/onboarding-hints.js` to render two `position: fixed` Neo-Brutalist hint popups (`SEARCH THIS PAGE CTRL + K` yellow box bottom-left; `CHAT WITH PORTFOLIO` green box bottom-right) with `2px solid #111` border, `4px 4px 0 #111` shadow, `12px` bold mono typography, and compact (`30×28px`) curved black SVG arrows pointing to their corner triggers; auto-animate once per session on viewports `>= 768px` (Search at `1.5s`, Chat at `1.9s`, visible `5s`, then slide down/fade), reappear on trigger hover/focus, open Search/Chat directly on click (stopping outside-click bubble interference), respect `prefers-reduced-motion: reduce`, and keep `Ctrl+K` / `Cmd+K` active. Add behind-card `CODE` (`160px`, `#EFEBE0`, `font-display font-black`, `aria-hidden`, `pointer-events-none`, hidden `< 1024px`, `-top-[74px] -left-[186px] z-0`) inside `HeroSection.jsx`'s `isolate` card wrapper so `"CO"` sits left of the card and `"DE"` shows its top half above the card top edge.
- **Commits Added:**
  - `#56` (`943ea76`): `feat(hero,hints): add timed/hover Neo-Brutalist hint popups with curved arrows and behind-card CODE word`
  - `#57` *(this commit)*: `docs: log onboarding hint popups and behind-card CODE word in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge checks (`360×800`, `768×1024`, `1366×768`, `1536×864`, `1920×1080`) verified `T_1750MS` (`searchVis: true, chatVis: false`), `T_2200MS` (`both true`), `T_7400MS` (`both false`), `RELOAD_SAME_SESSION` (`both false`), `hoverSearch`/`focusChat`/`searchOpenedByHint`/`chatOpenedByHint`/`ctrlKOpened` all `true`, `REDUCED_MOTION` (`transform: none`), `CODE` aligned at `1366`/`1536`/`1920` with `overlapsNav/Badge/Title: false`, hidden `< 1024px`, `overflowX: false`, and `0` console errors.

### Requirement #20 — Borderless Cropped Portrait Asset (`963×963`) & Full-Width `object-cover object-top` *(2026-12-13, Pre-Day-2)*
- **Requested Scope:** Crop out all 4 source border frame lines directly from `public/Assets/profile/ayush-portrait.jpg` (`1024×1024` -> clean `963×963` square with `RIGHT_EDGE_DARK=0`) and remove inner wrapper constraints/scaling in `app/components/HeroSection.jsx` so the portrait fills `100%` width & height with `object-cover object-top` while leaving `CODE`, the pink circle, hint popups, and overall layout untouched.
- **Commits Added:**
  - `#58` (`00dcb59`): `style(hero,assets): crop border frame from portrait JPEG and fill card width with object-cover object-top`
  - `#59` *(this commit)*: `docs: log borderless 963x963 portrait asset crop in progress report and roadmap`
- **Verification:** `npm run lint` (`exit 0`), `npm run build` (`exit 0`), and headless Edge screenshots at `1366×768` and `1920×1080` verified zero side/edge lines, intact curls & natural shoulders filling full card width, and `CONSOLE_ERRORS: []`.

### Pending / Remaining Days
- **Days 3–9:** Experience & CCC artifact breakdowns, domain filtering, interactive project architecture drawers, coding-stats resilience, full WCAG AA audit & `320px–1920px` responsiveness, custom font ESLint cleanup, asset compression, security QA (see `docs/COMMIT_ROADMAP.md`).
- **Day 10 / Blocker:** `.github/workflows/deploy.yml` stays untracked locally until the GitHub CLI / PAT token includes the `workflow` OAuth scope (`gh auth refresh -s workflow`). When enabling Pages CI/CD, also configure `NEXT_PUBLIC_WEB3FORMS_KEY` in GitHub Repository Variables/Secrets so Web3Forms works in the GitHub Actions static export.

---

## Completed — DAY 2 Report (`2026-12-13`, Commits `#60`–`#66`)
**Focus:** Hero section, navigation, personal branding, shared UI primitives, keyboard accessibility, and verification.
- **`#60` (`b703ef8`):** Extracted shared Neo-Brutalist `NeoActionLink` and `SectionEyebrow` UI primitives (`app/components/ui/`) and adopted them cleanly across Hero, About, Skills, Experience, and Projects after resolving three IDE save conflicts (`SectionEyebrow.jsx`, `NeoActionLink.jsx`, `ProjectsSection.jsx`) without losing prior features.
- **`#61` (`387f198`):** Implemented `requestAnimationFrame`-throttled scroll-spy tracking in `Navbar.jsx` with active `aria-current="location"` indicators across desktop and mobile navigation links.
- **`#62` (`d840782`):** Added fullscreen mobile menu (`#mobile-menu`) keyboard focus trapping (`Tab`/`Shift+Tab`), initial focus placement, `Escape`/close focus restoration to `#hamburger`, and background `inert` + `aria-hidden="true"` isolation.
- **`#63` (`269477e`):** Extracted `HeroActions.jsx` with `aria-live="polite"` resume download announcement and added `scripts/verify_resume.mjs` (`public/` & `out/` byte-identical `218,383 B` PDF check).
- **`#64` (`d8b9ab4`):** Added semantic `<section aria-labelledby>` + `<h2>` IDs across sections and single-track wrapping marquee fallback (`.marquee-duplicate` hidden, `.marquee-primary` `white-space: normal`) under `prefers-reduced-motion: reduce`.
- **`#65` (`f9dfc80`):** Replaced static cursor DOM listener queries with delegated `pointerover`/`pointerout` detection across dynamic Search/Chat/Hint widgets and disabled custom cursor tracking under `prefers-reduced-motion`.
- **Verification:** `npm run lint` (`0` errors, pre-existing line 105 font warning in `app/layout.js`), `npm run build` (`4/4` static pages exported), `node scripts/verify_resume.mjs` (`RESUME_CHECK_OK: public=218383B, out=218383B, referenced=true`), and headless Chrome CDP checks at `1440×900`, `375×812`, and `prefers-reduced-motion: reduce` (`overflowX: false`, `badgeTop === cardTop === 226`, `ctasBottom === cardBottom === 754`, scroll-spy `#about` / `#projects` verified, mobile focus trap + `Escape` restoration verified, `0` console errors).

---

## Post-Day-2 Independent Production Updates (`2026-12-13`–`2026-12-14`, Commits `#67`–`#71`)
- Verified automatic production deployments on Vercel (`https://ayushshukla45-github-io.vercel.app/`, `main` branch) with `NEXT_PUBLIC_WEB3FORMS_KEY` configured as a Vercel `Config` variable (`HAS_KEY=True`).
- Added **CCC Digital India Certificate of Merit (Top 18 / 95 interns, Ref `INT-05260726-367`)** (`#67` `a957b07`), **Product Matters 5.0 Bootcamp (IIT Guwahati · E-Cell, Credential ID `cc7894c7-d6e3-4ba1-bc7b-9c47a50201a0`)** (`#69` `c5c8dd8`, `#70` `59e9369`), softened HACKX badge styling (`#68` `2b733d4`, `#70` `59e9369`), and removed the external CodeChef Drive certificate link (`#71` `a9430c5`).

---

## Completed — DAY 3 Restart on `deployment` (`2026-12-15`, `7` Commits, Strict Design Freeze)
**Branch Strategy & Safety:** Production `main` was safely restored via forward snapshot commit `df5468cb80671d971bd08cef9156b93645f16a07` to exact `a9430c5` (excluding earlier unapproved Day 3 UI changes), and `deployment` was branched directly from `a9430c5` (`0` visual/UI/content changes permitted without explicit approval).
- **`695a14b`:** Removed the `< 400px` `.timeline-dot { left: -12px !important; }` CSS bug in `app/globals.css` and aligned `ExperienceSection.jsx` mobile spacing so dots sit centered (`0px` offset) over the `4px` timeline border across `320px+`.
- **`6a6990e`:** Added `section[id]:not(#top), #achievements { scroll-margin-top: 5.5rem; }` in `app/globals.css` so anchor and search jumps clear the fixed navbar while keeping Hero `#top` at `scroll-mt-20` (`80px`).
- **`b70737e`:** Added deterministic unique `id` fields across `EXPERIENCES` and `ACHIEVEMENTS` in `app/data/portfolio.js` and updated `ExperienceSection.jsx` React list keys without changing rendered badges or text.
- **`a9c7a27`:** Added non-visual semantic ARIA associations (`role="group"` + `aria-label` in `AboutSection.jsx`, `aria-labelledby` + `aria-label` lists in `SkillsSection.jsx`, and `role="region"` + `aria-labelledby` + contribution list labels in `ExperienceSection.jsx`).
- **`77dc855`:** Added `scripts/verify_portfolio_data.mjs` validating asset paths in `public/`, external link formats, unique IDs, removal of `codechefCertUrl`, and Design Freeze baseline counts (`6` skills, `3` experiences, `9` achievements, `5` projects).
- **`1952d3d`:** Added `scripts/verify_day3.mjs` testing `out/` across `320×640`, `375×812`, `768×1024`, `1440×900`, and `prefers-reduced-motion: reduce` (`overflowX: false`, `dotOffsets: [0, 0, 0]`, `scrollMarginTop` `80px`/`88px`, `aria-labelledby` resolution, Design Freeze absence assertions for excluded Day 3 UI items, and `0` console errors).
- **Verification & Preview:** `npm run lint` (`0` errors, pre-existing line 105 font warning in `app/layout.js`), `npm run build` (`4/4` static pages), `node scripts/verify_portfolio_data.mjs`, `node scripts/verify_resume.mjs`, and `node scripts/verify_day3.mjs` all passed cleanly.
- **Closure Audit & `axe-core` Accessibility Check:** Audited all `deployment` vs `a9430c5` diffs (`9` files, strictly non-visual/accessibility/testing/docs only); `axe-core` (`wcag2a`, `wcag2aa`, `best-practice` at `1440×900`) passed **`40` rules** with **`0` structural/ARIA violations** and surfaced **2 pre-existing frozen baseline `color-contrast` findings** (`bg-neo-blue` `#3b82f6` with `#ffffff` `3.67:1`, and `#projects-heading` outlined `#ffffff` over `#fbff48` `1.07:1`) left untouched under Design Freeze until/unless color adjustments are approved in Day 7+. Vercel Preview status on `deployment` (`https://ayushshukla45-github-io-git-deployment-ayush-02df.vercel.app/`) confirmed `success`, while `main` remains untouched at `df5468c` (`page-ad90f0470b730c1c.js`).

---

## Completed — DAY 4 Report on `deployment` (`2026-12-16`, `6` Commits, Strict Design Freeze)
**Focus:** Non-visual internal quality, component architecture, accessibility semantics, intrinsic image metadata, data invariants, and browser/Search regression verification for Projects & Project Cards.
- **`1c1c37c`:** Added verified intrinsic `imageWidth` & `imageHeight` (`1024×582`, `1280×800`, `800×450`, `1918×874`) across `FEATURED_PROJECTS` and `ADDITIONAL_PROJECTS` in `app/data/portfolio.js`.
- **`77577a7`:** Extracted pure `app/components/ProjectCard.jsx` out of `ProjectsSection.jsx` to isolate presentational card markup from client expand/collapse toggle state.
- **`29b2d4e`:** Added `aria-controls="additional-projects-panel"` + `aria-live="polite"` status feedback on `#projects-toggle-btn`, `revealed` prop forcing `reveal active` on toggled additional project cards so lazy-revealed cards never stay stuck at `opacity: 0`, intrinsic `width`/`height` + `decoding="async"` on project images, `aria-labelledby` card headings, `role="group"` link clusters, and semantic `<ul aria-label><li><span>` tech lists (preserving `search-widget.js` `span` indexing).
- **`00208cf`:** Extended `scripts/verify_portfolio_data.mjs` to parse PNG/JPEG/SVG headers on disk and verify `imageWidth`/`imageHeight` match, non-empty `problem`/`description`/`imageAlt`, unique `tech` arrays, `demo: null` on non-demo projects (`student-predictor`, `srm-mail`), and zero unverified JWT claims on `rentie`.
- **`d71a551`:** Added `scripts/verify_day4.mjs` testing `out/` across `320×640`, `375×812`, `768×1024`, and `1440×900` (`overflowX: false`, `aspect-video` geometry, `48×48px` targets, lazy-image loading on scroll, Ctrl+K Search `"Doubly Linked Lists"` auto-expanding `#additional-projects-panel` to `"true"`, and `0` non-contrast `axe-core` violations inside `#projects`).
- **Verification & Branch Parity:** `npm run lint` (`0` errors, pre-existing line 105 warning on `app/layout.js`), `npm run build` (`4/4` static pages), `node scripts/verify_portfolio_data.mjs`, `node scripts/verify_resume.mjs`, `node scripts/verify_day3.mjs`, and `node scripts/verify_day4.mjs` all passed cleanly. `main` stays untouched at `df5468c` (`a9430c5`).

---

## Completed — DAY 5 Report on `deployment` (`2026-12-17`, `5` Commits, Strict Design Freeze)
**Focus:** Non-visual network resilience, client caching, ARIA live/landmark semantics, strict schema/PDF invariants, and CDP headless verification for Achievements, Coding Profiles, and Resume integration.
- **`8c41208`:** Added `fetchJsonWithTimeout` (`7000ms` via `AbortController`), unmount abort cleanup, and 5-minute `sessionStorage` caching (`portfolio_gh_cache_v1_profile` / `portfolio_gh_cache_v1_heatmap`) in `app/components/CodingStatsSection.jsx`.
- **`f1fc832`:** Added `aria-labelledby` (`coding-github-heading`, `coding-leetcode-heading`, `coding-codechef-heading`) on profile `<article>` cards, `sr-only` `aria-live="polite"` GitHub state announcement, `role="img"` + `aria-label` on live heatmap, `role="status" aria-live="polite"` fallback message, `aria-label` on LeetCode focus list, and `role="group" aria-label="Primary hero actions"` in `app/components/HeroActions.jsx`.
- **`1cd58c1`:** Expanded `scripts/verify_portfolio_data.mjs` to enforce non-empty achievement fields, zero `bg-white` badge regressions, exact `CODING_PROFILES` handles/snapshots, and `PROFILE.resumePath` `%PDF-` magic header + size checks.
- **`1a68a8a`:** Added `scripts/verify_day5.mjs` testing built `out/` across `375×812` & `1440×900` (`overflowX: false`), mocked `200 OK` GitHub API + `365`-cell heatmap + reload `sessionStorage` cache hit (`0` redundant API calls), `403` rate-limit degradation (`SNAPSHOT`, `13+`, `Active`, `aria-live`/`role="status"`), `9` achievement cards (`HACKX` non-white computed `rgb(165, 243, 252)`), Hero `Download Resume` `aria-live` feedback + HTTP `200`/`%PDF-`, and `0` structural/ARIA `axe-core` violations inside `#achievements` and `#coding-stats`.
- **Verification & Branch Parity:** `npm run lint`, `npm run build` (`4/4` static pages), `verify_portfolio_data.mjs`, `verify_resume.mjs`, `verify_day3.mjs`, `verify_day4.mjs`, and `verify_day5.mjs` all passed cleanly. `main` stays untouched at `df5468c` (`a9430c5`).

---

## Completed — DAY 6 Report on `deployment` (`2026-12-18`, `6` Commits, Strict Design Freeze)
**Focus:** Non-visual form/widget reliability, WAI-ARIA combobox/dialog keyboard trapping & focus restoration, Contact Web3Forms timeout/honeypot protection, Footer landmark semantics, and scroll-observer efficiency.
- **`15e6230`:** Added `10000ms` `AbortController` timeout + unmount timer/abort cleanup, hidden `botcheck` honeypot check, `autoComplete="name"`/`"email"`, label-aligned copy `aria-label`, and `aria-live="polite"` copy/status feedback in `app/components/ContactSection.jsx`.
- **`291b392`:** Added `<footer aria-label="Site footer">`, `<nav aria-labelledby="footer-nav-heading">`, Label-in-Name profile `aria-label`s in `app/components/Footer.jsx`, plus initial rAF-throttled `#progressBar` sync and `revealObs.unobserve()` in `app/page.js`.
- **`5cf2715`:** Added `aria-haspopup`/`aria-controls`/`aria-expanded` on `#search-trigger-btn`, `role="combobox"`/`aria-controls`/`aria-activedescendant` + `role="listbox"`/`role="option"`/`aria-selected` + live result counts, `Tab`/`Shift+Tab` dialog focus trap, previous-focus return, and `@media (prefers-reduced-motion: reduce)` CSS/scroll guards in `public/js/search-widget.js`.
- **`72feea4`:** Added `aria-haspopup`/`aria-controls`/`aria-expanded`, `aria-hidden` panel toggling, `Escape` key handler restoring trigger focus, `role="log" aria-live="polite"` transcript, input `aria-label`, and reduced-motion scroll guard in `public/js/assistant-widget.js`.
- **`e3ead32`:** Added `scripts/verify_day6.mjs` verifying `out/` at `375×812` & `1440×900` (`overflowX: false`, Footer landmarks/links, `progressWidth >= 85%`, empty validation focus, honeypot blocking fetch, Web3Forms mocked `200`/`500`, Search `ArrowDown`/`Shift+Tab`/`Escape` focus return, Assistant query/`Escape` focus return, and `0` structural/ARIA `axe-core` violations inside `#contact` and `footer`).
- **Verification & Branch Parity:** `npm run lint`, `npm run build` (`4/4` static pages), `verify_portfolio_data.mjs`, `verify_resume.mjs`, `verify_day3.mjs`, `verify_day4.mjs`, `verify_day5.mjs`, and `verify_day6.mjs` all passed cleanly. `main` stays untouched at `df5468c` (`a9430c5`).

---

## Completed — DAY 8 Report on `deployment` (`2026-12-20`, `6` Commits, Strict Design Freeze)
**Focus:** Non-visual font self-hosting, ESLint warning elimination, structured SEO metadata, above-the-fold LCP hints, and asset verification.
- **`aa5c27f`:** Migrated `Space_Grotesk` and `JetBrains_Mono` to `next/font/google` (`display: "swap"`, CSS variables `--font-space-grotesk` / `--font-jetbrains-mono`) in `app/layout.js` and `tailwind.config.js`, added `var(--font-jetbrains-mono)` fallbacks in `public/js/search-widget.js`, `assistant-widget.js`, and `onboarding-hints.js`, removed render-blocking Google Fonts `<link>` tags, added `cdn.jsdelivr.net` `preconnect`, and eliminated the `@next/next/no-page-custom-font` ESLint warning (`0` warnings / `0` errors).
- **`2490f3f`:** Single-sourced `app/layout.js` metadata from `PROFILE`, added `robots` (`index`, `follow`, `max-image-preview: large`), Open Graph `siteName`/`locale`/`type`, upgraded JSON-LD to `@graph` (`Person` + `WebSite`), and added `<lastmod>2026-12-20</lastmod>` in `public/sitemap.xml`.
- **`3692765`:** Added `<link rel="preload" as="image" href="/Assets/profile/ayush-portrait.jpg">` in `app/layout.js` and `decoding="sync"` + `fetchPriority="high"` on the eager Hero portrait `<img>` in `app/components/HeroSection.jsx`.
- **`d86484c`:** Extended `scripts/verify_portfolio_data.mjs` to assert `963×963` portrait dimensions, `1200×630` `public/og-image.png`, valid `public/favicon.svg`, `public/robots.txt` canonical sitemap URL, and `public/sitemap.xml` ISO `<lastmod>`.
- **`c56c4b0`:** Added `scripts/verify_day8.mjs` validating HTTP `200` SEO endpoints (`/`, `/robots.txt`, `/sitemap.xml`, `/og-image.png`, `/favicon.svg`), `9` generated `.woff2` files in `out/_next/static/media/`, `0` Google Fonts links, JSON-LD `Person`+`WebSite`, portrait `fetchPriority="high"`, `CLS` (`0` at `375px`, `0.0067` at `1440px`), and zero console errors.
- **`1483f60`:** Recorded Day 8 progress and parity metrics.

---

## Completed — DAY 7 Catch-Up Report on `deployment` (`2026-12-20`, `4` Commits, Strict Design Freeze)
**Focus:** Completed Day 7's non-visual multi-viewport responsiveness, landmark structure, focus-visible styling, and full-document accessibility verification after Day 8 (`day 7 start we missed`) without modifying approved UI.
- **`3c585f5`:** Wrapped primary navigation in `<header>` landmark (`headerCount === 1`), inerted `<header>` during open `#mobile-menu`, added `aria-haspopup="dialog"` / `aria-controls` on mobile/tablet search and guide triggers, added `aria-hidden="true"` to decorative hamburger spans, and added high-contrast `focus-visible:outline-neo-yellow` rings on `#mobile-menu` links in `app/components/Navbar.jsx`.
- **`cc9260a`:** Broadened `:focus-visible` selectors (`select`, `summary`, `[tabindex]:not([tabindex="-1"])`) and switched `#mobile-menu` overflow to `overflow-y: auto; overscroll-behavior: contain` in `app/globals.css`.
- **`17392f3`:** Added `scripts/verify_day7.mjs` validating zero horizontal overflow (`overflowX: false`) across all `9` viewports (`320px–1440px`), complete landmarks (`header=1`, `nav>=2`, `main=1`, `footer=1`, `sectionCount=7`), `>= 44×44px` hamburger & floating/mobile widget triggers, mobile-menu `inert`/focus trap/`Escape` restoration, static `out/404.html`, and `0` non-contrast full-document `axe-core` violations at `375px` and `1440px`.
- **Advisory Design-Freeze Findings (`no visual edits made without approval`):**
  - Pre-existing `color-contrast`: `2` flagged elements (`bg-neo-blue` white text & `#projects-heading` white text on `#FBFF48`).
  - Pre-existing `< 44×44px` compact links/chips (`advisorySub44Count`: `22–31` depending on desktop vs mobile breakpoint).
  - Static 404: default exported `out/404.html` verified present (custom Neo-Brutalist `app/not-found.js` deferred under Design Freeze).
- **`0585205`:** Recorded Day 7 catch-up report, commit list, and deferred Design-Freeze visual findings.

---

## Completed — DAY 9 Report on `deployment` (`2026-12-20`, `4` Commits, Strict Design Freeze)
**Focus:** Security hygiene, external HTTP link verification, XSS escaping, reverse-tabnabbing prevention, dependency audit, and unified `npm run verify` script orchestration on `deployment`.
- **`b0cf577`:** Added `"noopener,noreferrer"` third argument to `window.open` in `public/js/assistant-widget.js` and replaced partial `<`/`>` escaping with full `escapeHtml()` + raw-slice `highlight()` in `public/js/search-widget.js`.
- **`5110f21`:** Added `scripts/verify_links.mjs` testing all `13` external URLs (`PROFILE.socials`, project GitHub/live demos, `CODING_PROFILES`, Remix Icon CDN) with cookie-auth redirect (`303 -> share.streamlit.io/-/auth/`) & bot-protection (`999`/`403`) awareness (`checked=13, failures=0`), and added `verify`, `verify:data`, `verify:links`, and `verify:e2e` scripts to `package.json`.
- **`5a4a902`:** Added `scripts/verify_day9.mjs` verifying zero source maps or secret patterns across `21` exported `out/` HTML/JS files, zero legacy owner strings, `.env.local` gitignore/untracked safety, `100%` `rel="noopener noreferrer"` across `21` `target="_blank"` anchors, `23` valid `#anchor` links, `0` local `>= 400` responses, live Search XSS & entity-highlight tests, and Assistant `window.open` `"noopener,noreferrer"` enforcement.
- **Advisory Findings (`no unapproved UI/major-upgrade changes`):**
  - `npm audit --omit=dev`: `3` advisories (`next@14.2.35`, `postcss`, `source-map-js`; `npm audit fix --force` requires breaking `next@16` jump); static `output: "export"` deployment has no Next.js server/Image Optimizer/Server Actions runtime exposed.
  - External Demo Note: `diabetes-prediction` Streamlit Cloud URL returns HTTP `303` to `share.streamlit.io/-/auth/` (owner may optionally verify/wake app before Day 10 release).
- **`03ad585`:** Recorded Day 9 verification and security findings.

---

## Completed — DAY 10 Report on `deployment` (`2026-12-20`, `5` Commits, Strict Design Freeze)
**Focus:** End-to-end live verification tooling, repository documentation, ancestry/tree parity checks, and final release decision preparation without auto-merging `deployment` into `main` or modifying `.github/workflows/deploy.yml`.
- **`ecd8d83`:** Added `scripts/verify_live.mjs` and `npm run verify:live` validating live Vercel Production (`https://ayushshukla45-github-io.vercel.app`: HTTP `200`, `83,733B` HTML, `218,383B` `%PDF-` Resume, `0` console errors, `overflowX: false` at `375px` & `1440px`) and cleanly detecting Vercel Preview SSO (`302 -> vercel.com/sso-api`) on `deployment` preview URLs.
- **`4a73f72`:** Updated `README.md` with `.env.local` / `NEXT_PUBLIC_WEB3FORMS_KEY` setup, full `npm run verify*` suite usage, `main` vs `deployment` branch structure, and GitHub Pages prerequisites.
- **`ceac71b`:** Created `docs/DAY10_RELEASE_DECISION.md` detailing side-by-side `main` (`df5468c` / `a9430c5`) vs `deployment` improvements, verified git ancestry (`merge-base = a9430c5`), `0`-file tree parity between `a9430c5` and `origin/main`, full `git merge -s ours` contribution/Vercel analysis, and `.github/workflows/deploy.yml` scope requirements (`gh` currently lacks `workflow` OAuth scope).
- **`b2f6e41`:** Eliminated React hydration timing flakiness in `scripts/verify_day7.mjs` during sequential full-suite runs.
- **10-Day Lifecycle Summary:** Completed Days 1–10 cleanly with **`65` core roadmap commits** (+ `49` independent edits + `1` baseline = **`115`** commits on `deployment`), `0` ESLint warnings/errors, `0` non-contrast `axe-core` violations across the full document, `0` horizontal overflow across `320px–1440px`, `13/13` verified external URLs, and **`0` unauthorized changes to production `main` (`df5468c`)**.
- **Verification & Branch Parity:** `npm run verify` (`lint` + `build` + `verify:data` + `verify_day3..day9`), `npm run verify:links`, and `npm run verify:live` all passed cleanly. Awaiting owner instruction on normal merge (`deployment -> main`), history-only `-s ours` merge, or keeping branches separate.
