# Ayush Shukla — Developer Portfolio

Personal developer portfolio for **Ayush Shukla**, Computer Science and Engineering undergraduate at **SRM University, Andhra Pradesh**, built with Next.js (App Router, static export) and Tailwind CSS and configured for GitHub Pages deployment at [https://ayushshukla45.github.io](https://ayushshukla45.github.io).

## Tech Stack

- **Framework:** Next.js 14 (App Router, `output: "export"`)
- **UI:** React 18, Tailwind CSS 3, Space Grotesk & JetBrains Mono, Remix Icon
- **Client Utilities:** Site search (`public/js/search-widget.js`), rule-based portfolio guide (`public/js/assistant-widget.js`), GitHub public API integration with verified fallbacks

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static Build & GitHub Pages

```bash
npm run build
```

This generates the static site in `out/`. Pushing to `main` triggers `.github/workflows/deploy.yml` to build and deploy `out/` to GitHub Pages.

## Documentation

- [Development Progress](docs/DEVELOPMENT_PROGRESS.md)
- [Commit Roadmap](docs/COMMIT_ROADMAP.md)
