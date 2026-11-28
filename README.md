# Tamal Ahmed — Engineering Portfolio

A modular, zero-bloat personal portfolio built on **Astro 7** with strictly typed Markdown content collections, Swiss architectural editorial design, and dual light/dark themes.

## Why This Stack

- **1 runtime dependency (`astro`):** No React hydration bloat, no CMS lock-in, no database to maintain.
- **Content separated from UI:** Projects, ADRs, and technical articles are plain `.md` files validated at build time via Zod (`src/content.config.ts`).
- **Dedicated shareable URLs:** Link hiring managers directly to `/projects/indi-genius`, `/adrs/adr-01-identifiers-only-wire-contract`, or `/writing/...`.
- **Add a new homepage section in 2 minutes:** Create a component in `src/components/sections/` and drop `<MySection />` into `src/pages/index.astro`.

---

## Quick Start

Requires **Node.js 22+**.

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

To verify a production static build locally:

```bash
npm run build
npm run preview
```

---

## First-Time Personalization (2 Minutes)

1. **Update your real profile URLs** in `src/data/profile.ts` (GitLab, LinkedIn, LeetCode, HackerRank).
2. *(Optional)* Drop your resume PDF into `public/resume.pdf` and set `showResumeButton: true` in `src/data/profile.ts`.
3. *(Optional)* Update `repoUrl` in `src/content/projects/popbom-recommendation.md` and `popbom-visual-search.md`.
4. *(Optional)* Set your custom domain in `astro.config.mjs` (`site: 'https://yourdomain.com'`).

---

## Day-to-Day Maintenance Guide

| What you want to update | File to edit or add |
| :--- | :--- |
| Bio, email, status, social links, hero metrics | `src/data/profile.ts` |
| Work experience, education, workshops | `src/data/experience.ts` |
| Skills & capabilities matrix | `src/data/capabilities.ts` |
| Add a new project case study | Create `src/content/projects/my-project.md` |
| Add a new Architectural Decision Record | Create `src/content/adrs/adr-05-my-decision.md` |
| Publish a technical note / blog post | Create `src/content/writing/my-post.md` |
| Add a new homepage section | Add component in `src/components/sections/` & import in `src/pages/index.astro` |
| Change colors, fonts, or dark mode palette | `src/styles/tokens.css` |

---

## Zero-Ops Deployment (Free)

Push this folder to a GitHub or GitLab repository, then connect it to any static host:

### Option A: Cloudflare Pages (Recommended — Global Edge CDN, Unlimited Bandwidth)
1. Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Select your repo.
3. Framework preset: **Astro** (Build command: `npm run build`, Output directory: `dist`).
4. Deploy. Every `git push` to `main` redeploys automatically in ~20 seconds.

### Option B: Vercel
1. Import repository on [vercel.com](https://vercel.com).
2. Vercel auto-detects Astro (`npm run build` / `dist`). Click **Deploy**.

### Option C: Netlify
1. Import repository on [app.netlify.com](https://app.netlify.com).
2. Build command: `npm run build`, Publish directory: `dist`. Click **Deploy**.
