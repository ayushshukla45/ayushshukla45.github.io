# Ayush Shukla — Developer Portfolio

Personal developer portfolio for **Ayush Shukla**, Computer Science and Engineering undergraduate at **SRM University, Andhra Pradesh**, built with Next.js 14 (App Router, static export) and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 14 (`output: "export"`, `trailingSlash: true`)
- **UI & Styling:** React 18, Tailwind CSS 3, self-hosted `next/font/google` (`Space Grotesk` variable & `JetBrains Mono` variable), Remix Icon
- **Client Utilities:** Site search (`public/js/search-widget.js`), rule-based portfolio guide (`public/js/assistant-widget.js`), onboarding hints (`public/js/onboarding-hints.js`), GitHub public API integration with `sessionStorage` caching and verified snapshot fallbacks, and Web3Forms contact submission

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your public Web3Forms key to NEXT_PUBLIC_WEB3FORMS_KEY in .env.local
npm run dev
```

Open `http://localhost:3000`.

> Never commit `.env.local`. Only `.env.example` is tracked in Git.

## Verification & Quality Suite

Run the full automated audit (ESLint, Next.js static export build, portfolio data & PDF invariants, and headless Chromium E2E checks across `320px–1440px` + `axe-core` + security scans):

```bash
npm run verify
```

Individual verification scripts:

```bash
npm run verify:data   # Schema invariants, asset dimensions, Resume %PDF- check
npm run verify:e2e    # Days 3–9 headless Chromium CDP & axe-core regression suites
npm run verify:links  # Live HTTP check across external project, social & CDN URLs
npm run verify:live   # Live deployed URL smoke check (--url=<https-url>)
```

## Branching & Deployment

- **`main`:** Preserved production baseline (`df5468c`, matching pre-Day-3 snapshot `a9430c5`) automatically deployed to [Vercel Production](https://ayushshukla45-github-io.vercel.app/).
- **`deployment`:** Engineering roadmap branch (`Days 3–10`) deployed to Vercel Preview builds for side-by-side verification prior to any release decision.
- **GitHub Pages (optional):** Automated static export to GitHub Pages requires pushing `.github/workflows/deploy.yml` with a token holding the GitHub `workflow` OAuth scope and setting `NEXT_PUBLIC_WEB3FORMS_KEY` in the build environment.

## Documentation

- [Development Progress](docs/DEVELOPMENT_PROGRESS.md)
- [Commit Roadmap](docs/COMMIT_ROADMAP.md)
- [Day 10 Release Decision & Branch Comparison](docs/DAY10_RELEASE_DECISION.md)
