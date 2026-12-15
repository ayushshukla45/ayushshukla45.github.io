# Development Progress Log

**Owner:** Ayush Shukla (`ayushshukla45`)  
**Repository:** `https://github.com/ayushshukla45/ayushshukla45.github.io`  
**Target Site:** `https://ayushshukla45-github-io.vercel.app` (Vercel `main` production) / `https://ayushshukla45.github.io`  
**Branch:** `main`  
**Last Updated:** 2026-12-15

---

## Overall Progress Toward ~100-Commit 10-Day Lifecycle

| Metric | Count / Status |
|---|---|
| **Baseline Commit (`ebeaa7a`)** | `1` |
| **Commits Created on Day 1 (`2026-12-12`)** | `14` (`#2` through `#15`) |
| **Pre-Day-2 Requirement Commits (`2026-12-12`)** | `44` (`#16`–`#18` Portrait & About; `#19`–`#22` Skills/Contact/Assistant; `#23`–`#24` Rentie poster; `#25`–`#26` Web3Forms & location copy; `#27`–`#28` ProjectCard frame; `#29`–`#30` Editorial Hero + About card; `#31`–`#34` Hero polish & restored animated geometric accents; `#35`–`#36` Hero proportions & hover-only tooltips; `#37`–`#39` Shared `1400px` grid, `480px` portrait alignment, unified `2px`/`5px` tokens & `< 1024px` collapse; `#40`–`#41` Full-viewport Hero, yellow intro box, blue divider, outer-gutter decos, kerning & colorized profile buttons; `#42`–`#43` Larger widget icons, balanced blue/pink Hero blocks & animated blue marquee between Hero and About; `#44`–`#45` `520px` grid, exact spacings `24/8/32/28px`, `32px`/`clamp(64px,7.5vw,136px)` typography, `720px` bio & corner shape rules; `#46`–`#47` Remove pink corner circle; `#48`–`#49` Restore faint `BUILD` watermark; `#50`–`#51` Final 4 Hero fixes; `#52`–`#53` Pink circle behind card via `isolation: isolate` & full-shoulder portrait; `#54`–`#55` Proportional `68px` pink corner circle & borderless `1:1` portrait crop; `#56`–`#57` Timed/hover onboarding hint popups & behind-card `CODE` word; `#58`–`#59` Cropped `963×963` borderless portrait asset & full-card `object-cover object-top`) |
| **Day 2 Commits (`2026-12-13`)** | `7` (`#60` `b703ef8` Shared `NeoActionLink` & `SectionEyebrow`; `#61` `387f198` Navbar scroll-spy `aria-current`; `#62` `d840782` Mobile menu focus trap, `inert` isolation & `Escape` restore; `#63` `269477e` `HeroActions` resume `aria-live` feedback & `verify_resume.mjs`; `#64` `d8b9ab4` Section `aria-labelledby` landmarks & reduced-motion single-track marquee; `#65` `f9dfc80` Delegated hover cursor & reduced-motion guard; `#66` `05fb378` Day 2 docs & verification closure) |
| **Post-Day-2 Production & Credential Refinements (`2026-12-13`–`14`)** | `5` (`#67` `a957b07` CCC Top 18/95 Certificate of Merit; `#68` `2b733d4` Neo-Red HACKX badge contrast fix; `#69` `c5c8dd8` Product Matters 5.0 IIT Guwahati certification 3×3 grid; `#70` `59e9369` Sky-cyan HACKX tint, IIT Guwahati pill & dashed credential footer; `#71` `a9430c5` Remove external CodeChef badge certificate link) |
| **Day 3 Commits (`2026-12-15`)** | `10` (`#72` `d8c24b7` Academic Record & Core Coursework strip in About; `#73` `7f49c9e` `EXPERIENCES` credential tiers & CCC breakdown data; `#74` `e7bfb89` `ExperienceCard` verification pills & breakdown toggle; `#75` `de3014f` `SkillsSection` domain filters & GenAI study disclaimer; `#76` `c011b59` Mobile timeline dot axis alignment across `320px+`; `#77` `b87ec4f` Mid-day Day 3 checkpoint; `#78` `7e77c6d` Copyable CCC reference `INT-05260726-367` action; `#79` `46f9b92` Skills arrow-key navigation, `Reset` control & item counts; `#80` `bd32512` Section `scroll-margin-top` offsets & `Escape` breakdown collapse; `#81` `scripts/verify_day3.mjs` & separated roadmap tracking closure) |
| **Core 10-Day Roadmap Commits (`Days 1–3`)** | **`31` / `~100`** (`14` Day 1 + `7` Day 2 + `10` Day 3) |
| **Ad-Hoc User-Requested Changes *(excluded from 100-commit roadmap target)*** | `49` (`44` Pre-Day-2 + `5` Post-Day-2) |
| **Total Verified Commits on `origin/main`** | `81` (`1` baseline + `31` roadmap + `49` ad-hoc) |
| **Active Stage Completed** | **DAY 3 — Education, CCC Experience Breakdown & Technical Skills** (`2026-12-15`) |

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

## Post-Day-2 Production & Credential Updates (`2026-12-13`–`2026-12-14`, Commits `#67`–`#71`)
- Verified automatic production deployments on Vercel (`https://ayushshukla45-github-io.vercel.app/`, connected to `main`) with `NEXT_PUBLIC_WEB3FORMS_KEY` configured as a Vercel Config variable (`HAS_KEY=True`).
- Added **CCC Digital India Certificate of Merit (Top 18 / 95 interns, Ref `INT-05260726-367`)** (`#67` `a957b07`) and **Product Matters 5.0 Bootcamp (IIT Guwahati · E-Cell, Credential ID `cc7894c7-d6e3-4ba1-bc7b-9c47a50201a0`)** (`#69` `c5c8dd8`, `#70` `59e9369`) to balance Achievements into a 3×3 grid with a dashed credential metadata footer and light sky-cyan `Hackathon` badge on HACKX (`#68` `2b733d4`, `#70` `59e9369`).
- Removed the external CodeChef Drive certificate link from `CodingStatsSection.jsx` (`#71` `a9430c5`).

---

## Completed — DAY 3 Report (`2026-12-15`, Commits `#72`–`#81` — `10` Roadmap Commits)
**Focus:** Education context, CCC Software Engineering Internship workflow & endpoint breakdown, interactive technical skills domain filtering, accessibility refinements, and mobile timeline alignment.
- **`#72` (`d8c24b7`):** Added `coreCoursework` and `academicFocus` in `app/data/portfolio.js` and rendered a compact **Academic Record & Core Coursework** strip (`SRM University, Andhra Pradesh · Aug 2024 – May 2028 · CGPA: 8.79` + 5 verified coursework/focus tags) inside `AboutSection.jsx`.
- **`#73` (`7f49c9e`):** Enriched `EXPERIENCES` in `app/data/portfolio.js` with `credentialTier` / `tierStyle` badges distinguishing verified internship certificates from participation certificates and campus lab roles, plus verified `technicalBreakdown` data for the CCC *Student Readiness Score Engine*.
- **`#74` (`e7bfb89`):** Created `app/components/ExperienceCard.jsx` (`"use client"`) and integrated it into `ExperienceSection.jsx`, adding an accessible `aria-expanded` / `aria-controls` toggle for the CCC *Student Readiness Score Engine* stack (`React`, `TypeScript`, `TanStack Router`, `TanStack Query`, `Recharts`, `Tailwind CSS`, `shadcn/ui`, `Better Auth Client`, 7 REST endpoints, 91 commits / 9 merged PRs).
- **`#75` (`de3014f`):** Converted `SkillsSection.jsx` to support interactive domain filtering (`All Domains (6)`, `Web & Backend`, `Languages & Core CS`, `ML & GenAI Study`) with `aria-pressed`, `aria-live="polite"` count status, DOM preservation for Search indexing, and an explicit `STUDY ONLY` non-production coursework disclaimer banner on *GenAI & Agentic AI*.
- **`#76` (`c011b59`):** Removed the `< 400px` `-12px` `.timeline-dot` override in `app/globals.css` and aligned `ExperienceCard.jsx` (`pl-7`) & `ExperienceSection.jsx` (`ml-4`) spacing so `.timeline-dot` centers cleanly (`0px` offset) over the `4px` timeline border across all viewports.
- **`#77` (`b87ec4f`):** Logged initial Day 3 verification and Vercel live deployment check in `docs/`.
- **`#78` (`7e77c6d`):** Added `credentialCode: "INT-05260726-367"` in `app/data/portfolio.js` and an accessible one-click `Copy Ref` clipboard action with `aria-live="polite"` confirmation in `ExperienceCard.jsx`.
- **`#79` (`46f9b92`):** Added `ArrowLeft` / `ArrowRight` / `Home` / `End` roving keyboard focus navigation, explicit `Reset` filter control, and per-category item/study counts in `SkillsSection.jsx`.
- **`#80` (`bd32512`):** Added uniform `scroll-margin-top: 5.5rem` across `section[id], #achievements` in `app/globals.css` so anchor links clear the fixed navbar, plus `Escape` key collapse and focus restoration in `ExperienceCard.jsx`.
- **`#81` *(this commit)*:** Added persistent automated headless browser verification script `scripts/verify_day3.mjs` and separated Core 10-Day Roadmap commit tracking (`31 / ~100` across Days 1–3) from ad-hoc user-requested change commits (`49`).
- **Verification:** `npm run lint` (`0` errors, pre-existing line 105 font warning in `app/layout.js`), `npm run build` (`4/4` static pages exported), `node scripts/verify_resume.mjs`, and `node scripts/verify_day3.mjs` across `320×640`, `375×812`, `768×1024`, and `1440×900` (`overflowX: false`, `dotOffsetsFromLineCenterPx: [0, 0, 0]`, copyable `INT-05260726-367` action, breakdown `Escape` restore, Skills `ArrowRight` + `ML & GenAI Study` + `Reset`, `0` console errors).

---

## Upcoming — DAY 4 Plan
**Focus:** Project showcases (*Rentie*, *FinDash*, *Academic Performance Prediction System*, *Diabetes Risk Prediction*, *SrmMail*) — category filters, team-role vs. solo attribution pills, verified architecture drawers, and clean no-demo fallback UI (see `docs/COMMIT_ROADMAP.md`).
