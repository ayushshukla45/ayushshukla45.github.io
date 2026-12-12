# Development Commit Roadmap (~100-Commit Lifecycle Plan)

This roadmap outlines the genuine, milestone-driven development lifecycle toward approximately 100 meaningful commits for `ayushshukla45.github.io`. Every commit corresponds to real, verified engineering work — no artificial micro-commits or fabricated changes.

---

## Completed Foundation & Static Portfolio Launch (Commits `1`–`15`)

| Range | Milestone | Status |
|---|---|---|
| Commit `1` | Initial baseline portfolio backup (`ebeaa7a`) | Done |
| Commits `2`–`4` | Original-owner asset cleanup, Next.js static export + ESLint config, verified resume & project media | Done (`5b4d842`, `5da1265`, `43c5ca5`) |
| Commit `5` | Verified `portfolio.js` data module with factual accuracy audit fixes | Done (`76b1eb4`) |
| Commits `6`–`11` | Neo-Brutalist CSS rules, responsive `Navbar`, `HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`, `ProjectsSection`, `CodingStatsSection`, `ContactSection`, `Footer`, and modular `app/page.js` | Done (`8d37643` → `0562623`) |
| Commits `12`–`13` | Personalized search/assistant/onboarding widgets + SEO metadata, JSON-LD, OG image, favicon, `robots.txt`, `sitemap.xml` | Done (`014b56e`, `9755414`) |
| Commit `14` | Documentation suite (`README.md`, `docs/DEVELOPMENT_PROGRESS.md`, `docs/COMMIT_ROADMAP.md`) | Current Milestone |
| Commit `15` | GitHub Pages deployment workflow (`.github/workflows/deploy.yml`) | Blocked awaiting `workflow` OAuth scope |

---

## Post-Launch Engineering Lifecycle (Commits `16`–`100+`)

### Phase 6 — Accessibility & Responsive Polish *(Commits `16`–`28`, ~13 commits)*
- Keyboard focus trapping inside `#mobile-menu`, `#site-search-overlay`, and assistant drawer.
- `aria-live` status announcements for email copy, search result count updates, and form validation errors.
- Skip-link focus styling and WCAG AA contrast validation across yellow/green/pink surfaces.
- `prefers-reduced-motion` hardening for hover transforms and floating cursor cleanup.
- Narrow-viewport (`320px`–`375px`) overflow checks across Hero typography, Experience timeline dots, and Project tags.

### Phase 7 — Project Ecosystem Repairs & Contact Delivery *(Commits `29`–`40`, ~12 commits)*
- Rebuild & re-serialize `gpa_predictor.pkl` on Python 3.13 / modern `scikit-learn` in `Student-Performance-Predictor`, verify live Streamlit deployment, and restore `demo` link cleanly.
- Verify or document `rentie-frontend` backend seed availability or swap demo link status notes accurately.
- Integrate a static-compatible form endpoint (e.g., Formspree/Web3Forms with strict validation, honeypot, and clear error states) alongside `mailto:` fallback.
- Custom static `app/not-found.js` page matching the Neo-Brutalist design system.

### Phase 8 — Project Case Studies & Verified Content Expansion *(Commits `41`–`56`, ~16 commits)*
- Add interactive project detail drawers/routes (`/projects/[slug]`) documenting architecture decisions, data schemas, and engineering takeaways for FinDash, Rentie, Student Performance Predictor, Diabetes Prediction App, and SrmMail.
- Document and showcase *Student Readiness Score Engine* architecture & contributions once team repository permissions/assets are finalized.
- Add inline verification metadata badges (GitHub repo links, certificate links such as Credly `MongoDB` badge & Google Ambassador badge).
- Build lightweight coding-profile offline cache / snapshot timestamps cleanly separated from live GitHub API state.

### Phase 9 — Automated Testing & CI Quality Gates *(Commits `57`–`70`, ~14 commits)*
- Add Playwright E2E smoke tests covering desktop (`1440px`), tablet (`768px`), and mobile (`360px`) viewports.
- Automated checks for zero console errors, zero horizontal overflow, working internal anchor links, and valid `/Assets/Resume/Ayush_Shukla_Resume.pdf` download (`HTTP 200`).
- Unit tests validating `portfolio.js` schema invariants (required fields, valid HTTPS links, existing local image paths).
- GitHub Actions PR verification job running `npm run lint`, `npm run build`, and Playwright smoke tests on exported `out/`.

### Phase 10 — Performance, Fonts & Asset Optimization *(Commits `71`–`82`, ~12 commits)*
- Migrate fonts cleanly without `@next/next/no-page-custom-font` warnings (keeping widget font consistency via CSS font variables).
- Compress and convert PNG project screenshots to WebP with explicit `width`/`height` attributes to prevent CLS.
- Self-host or subset icon fonts and audit bundle size (`First Load JS`) per static route.
- CSP-friendly inline script/style review and external link security verification (`rel="noopener noreferrer"`).

### Phase 11 — Technical Notes & Engineering Log *(Commits `83`–`92`, ~10 commits)*
- Add concise static `/notes` articles documenting real technical learnings (TanStack Query mock-first contracts, Recharts responsive sizing, Random Forest GPA prediction pipeline).
- Update `sitemap.xml` generation cleanly for new static routes and expand `Ctrl+K` search index coverage.

### Phase 12 — Ongoing Portfolio Evolution & Releases *(Commits `93`–`100+`, ~8+ commits)*
- Semester-by-semester academic updates (CGPA, coursework, new hackathons/internships/ML systems).
- Periodic dependency and security updates (`npm audit`, Next.js/Tailwind maintenance).
- Tagged production milestones (`v1.0.0` initial verified launch, `v1.1.0` testing & accessibility release, `v2.0.0` case studies).
