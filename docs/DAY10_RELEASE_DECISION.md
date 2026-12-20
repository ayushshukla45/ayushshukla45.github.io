# Day 10 Release Decision, Branch Comparison & Git Safety Guide

**Date:** 2026-12-20  
**Repository:** `https://github.com/ayushshukla45/ayushshukla45.github.io`  
**Owner:** Ayush Shukla (`ayushshukla45`)

> **Important:** Neither branch has been merged automatically. Production remains unchanged on `main` (`df5468c`, matching approved Day 2 pre-Day-3 snapshot `a9430c5`) while you inspect `main` vs `deployment` side by side.

---

## 1. Branch Baseline & Ancestry Verification

| Branch / Ref | Commit SHA | Purpose & Verified State |
|---|---|---|
| **`a9430c5` (`merge-base`)** | `a9430c50453082cea26c82fc4c14fbfc0ec01fbc` | Approved pre-Day-3 production snapshot (`#71`); exact common ancestor of `main` and `deployment`. |
| **`origin/main` (`main`)** | `df5468cb80671d971bd08cef9156b93645f16a07` | Active Production branch on Vercel (`https://ayushshukla45-github-io.vercel.app/`). `git diff --name-only a9430c5 origin/main` = **`0` files** (bit-for-bit identical tree to `a9430c5`). |
| **`deployment`** | Days 3–10 roadmap branch | Preserves strict **Design Freeze** (`0` visual/copy/layout/color changes) while adding accessibility, performance, SEO, security, and automated verification engineering. |

---

## 2. Side-by-Side Comparison: `main` vs `deployment`

| Area | `main` (`df5468c` / `a9430c5`) | `deployment` (Days 3–10 under Design Freeze) |
|---|---|---|
| **Visual UI, Layout, Colors, Copy** | Approved Day 2 design | **Identical** (`0` unapproved visual, badge, copy, or theme changes) |
| **320px–1440px Responsiveness** | `< 400px` timeline dot offset & missing `#mobile-menu` scroll containment | Zero overflow (`overflowX: false`) verified across all 9 viewports (`320px–1440px`), aligned mobile dots (`0px` offset), `88px` anchor scroll-margin clearance |
| **Landmarks & Accessibility** | Missing `<header>` banner; Search/Guide widgets lack combobox/focus-trap/`Escape` focus return | `<header>` + `<nav>` + `<main>` + `<footer>` landmarks; `aria-labelledby` across all sections/cards; WAI-ARIA `combobox`/`listbox` Search focus trap; Assistant `Escape` focus return + `role="log"`; `0` non-contrast full-document `axe-core` violations (`375px` & `1440px`) |
| **Fonts & Performance** | External `fonts.googleapis.com` render-blocking `<link>`, `@next/next/no-page-custom-font` ESLint warning | Self-hosted WOFF2 via `next/font/google` (`0` ESLint warnings, `CLS=0` mobile / `0.0067` desktop), LCP `fetchPriority="high"` + preload, intrinsic `width`/`height` on project media, `rAF` progress bar & `revealObs.unobserve()`, `7000ms` GitHub fetch timeout + 5-min `sessionStorage` cache |
| **SEO & Structured Data** | Single `Person` JSON-LD node; sitemap missing `<lastmod>` | `Person` + `WebSite` `@graph` JSON-LD, `robots` (`max-image-preview: large`), OG metadata derived from `PROFILE`, `<lastmod>2026-12-20</lastmod>` |
| **Security & QA Scripts** | No automated Playwright/CDP suite or link checker | Entity-safe `escapeHtml()` in Search, `"noopener,noreferrer"` in Assistant `window.open`, Web3Forms `10000ms` `AbortController` timeout + honeypot check, plus `npm run verify`, `verify:data`, `verify:links`, `verify:live` |

---

## 3. Live Deployment & Hosting Observations

1. **Vercel Production (`https://ayushshukla45-github-io.vercel.app/`):** HTTP `200 OK`, serving untouched pre-Day-3 `main` (`83,733` bytes HTML, `/Assets/Resume/Ayush_Shukla_Resume.pdf` `218,383` bytes `%PDF-`, `Hero` portrait loaded `963×963`).
2. **Vercel Preview (`https://ayushshukla45-github-io-git-deployment-ayush-02df.vercel.app/`):** Latest `deployment` preview builds show `state: "success"` via GitHub commit status, guarded publicly behind Vercel Preview SSO (`302 -> vercel.com/sso-api`) so only authenticated Vercel team/owner sessions view previews directly.
3. **GitHub Pages Workflow (`.github/workflows/deploy.yml`):** Kept **untracked locally** because current `gh` token scopes (`gist`, `read:org`, `repo`) omit `workflow`, and pushing workflows requires explicit approval. If enabled later, add `env: NEXT_PUBLIC_WEB3FORMS_KEY: ${{ secrets.NEXT_PUBLIC_WEB3FORMS_KEY }}` on its `npm run build` step so static contact form submissions work on `ayushshukla45.github.io`.

---

## 4. Merge Options for Your Explicit Decision

### Option A — Standard Merge (`deployment` -> `main`) *(Recommended if preview review looks good)*
- Keeps `deployment`'s audited non-visual engineering, `0`-warning lint, SEO `@graph`, accessibility, and `npm run verify` suite while preserving the exact frozen portfolio look.
- Command (run only after your approval):
  ```bash
  git checkout main
  git merge --no-ff deployment
  git push origin main
  ```
- **Vercel impact:** Triggers a production deployment on `https://ayushshukla45-github-io.vercel.app/` with the audited Days 3–10 engineering code and identical frozen UI.

### Option B — History-Only Integration (`git merge -s ours deployment` on `main`)
*(Investigated per your prior instruction — **NOT** executed without your explicit approval.)*

1. **Exact behavior:** Creating a merge commit on `main` using `git merge -s ours deployment -m "..."` creates a commit with two parents (`origin/main` and `deployment`), while Git's `-s ours` merge strategy **ignores every tree/file change from `deployment`** and sets the resulting tree strictly equal to `main`'s current tree (`df5468c`).
2. **Commit ancestry verified:** `git merge-base origin/main deployment` = `a9430c5`. Recording `deployment` as the second parent makes all `deployment` commits reachable from `main` without altering `main` history (`--no-ff`, zero `rebase`/`reset`/force-push).
3. **Tree parity verified:** Because `git diff --name-only a9430c5 origin/main` is `0` files, the resulting tree after `git merge -s ours deployment` matches the approved Day 2 pre-Day-3 snapshot `a9430c5` byte-for-byte.
4. **GitHub contribution eligibility:** Making `deployment` commits reachable from the repository's default branch (`main`) makes qualifying commits (authored with your GitHub account email and original timestamps) eligible on your GitHub contribution graph.
5. **Vercel production implications:** Pushing that merge commit updates `origin/main` ref cleanly and triggers a routine Vercel Production build using the exact pre-Day-3 `df5468c`/`a9430c5` source tree—meaning the deployed live site stays visually and functionally identical to pre-Day-3 `main`.
6. **Requirement before running:** Explicit owner approval.
