# Repository Guide

## Graphify Workflow

Work from this repository's root. This workflow is mandatory for code investigation and implementation.

**Before implementation**

1. Read `graphify-out/GRAPH_REPORT.md` if present. If `graphify-out/` or its `graph.json` is missing, build the graph first with `graphify .` (the `/graphify .` skill invocation). Exclude `node_modules/`, `dist/`, `build/`, `.next/`, and `.git/` at every depth. Ensure these directory patterns are covered by the defaults or add them to `.graphifyignore`, preserving its existing entries. Keep ignored secrets outside the scan. For a CLI-only build, use `graphify extract .`.
2. Run `graphify query "<task question>"` to locate modules and dependencies. Use `graphify path "<source>" "<target>"` to trace dependencies and `graphify explain "<node>"` to inspect a symbol and its neighbors. These commands use this repository's `graphify-out/graph.json` by default. Assess the blast radius before using `grep`, `rg`, `find`, or broad file reads. Start with the paths identified by the graph and limit further searches to gaps it leaves.

**After implementation**

- Run `graphify . --update` (the `/graphify . --update` skill invocation) after code changes that add, remove, or rename files, modules, classes, functions, or cross-module dependencies. The code-only terminal equivalent is `graphify update .`. Verify that the graph reflects the changes. If the CLI rejects a smaller graph after deletions, rerun `graphify update . --force`.

Keep `AGENTS.md` and `CLAUDE.md` synchronized. Apply every edit to both files in the same change.

## Localization

Thai is this site's first language. The standards are in the `veil` repository, `docs/LOCALIZATION.md` and `docs/THAI_STYLE_GUIDE.md`; terms are in `docs/th-TH.glossary.json` (the feature is `Space`; `พื้นที่ทำงาน` only describes it). That file and `scripts/check-thai.mjs`, which runs in `pnpm lint`, are copies of `veil`'s: edit them there. This repository has no CI, so run `pnpm lint` before publishing. Do not reword the legal pages without the owner's approval.

## Project Overview

Veil landing page — a single-page marketing/landing site for the Veil product (a privacy-focused team communication platform). The app at https://app.veil.in.th is separate; this repo is only the landing page hosted at https://veil.in.th.

## Commands

- `pnpm dev` — start dev server on port 3000
- `pnpm build` — type-check with `tsc -b` then build with Vite
- `pnpm lint` — run ESLint (with auto-fix via vite-plugin-eslint2 during dev)
- `pnpm preview` — preview production build on port 8000

## Tech Stack

- **React 19** + **TypeScript** + **Vite 7**
- **react-router-dom** for routing
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin, imported in `src/global.css`, which also pulls in `src/styles/root.css`)
- **framer-motion** for DOM animation, **three** with **@react-three/fiber** for the
  home page's one lazy-loaded canvas
- The local Veil icon kit in
  `src/assets/icons/veil` for icons (preloaded from `src/main.tsx`)
- **pnpm** as package manager

The landing site uses checked-in copies of the main app's UI primitives and their
variants. Run `pnpm sync:veil-ui` with `../veil` present to refresh them, or
`pnpm sync:veil-ui --check` to check for drift. The sync remaps app-specific
imports to landing adapters. The sync also copies the main app palette and extracts the Flow control tokens.
`src/styles/veil-ui.css` registers the shared tokens and `src/lib/landing-motion.ts` uses the main app's motion timings.
Standalone builds use the checked-in component files.

## Architecture

Routes are defined in `src/App.tsx` with `BrowserRouter`. The footer language selection applies across the site, persists on the device, and defaults to Thai. Both languages share the same URLs. Path constants live in `src/constants/routes.ts`.

- `/` → `src/pages/Home.tsx`, which renders `src/components/landing/veil-landing.tsx`
  inside the shared header (`src/components/layout/site-header.tsx`) and footer
  (`src/components/layout/editorial-shell.tsx`).
  The sections, the recorded clips and how to re-record them are described in
  `docs/LANDING-EXPERIENCE.md`.
- `/pricing` → `src/pages/Pricing.tsx` shows personal and Space prices in THB and separate comparisons.
- `/terms-of-service` and `/privacy-policy` → `src/pages/`, both rendered through
  `src/components/legal/legal-layout.tsx`. Both are written against **Thai law** —
  the privacy page is a PDPA (Personal Data Protection Act B.E. 2562) notice with
  the sections that Act requires, and the terms are governed by Thai law. Keep
  the statutory references intact when editing the copy.
- `/contact` → `src/pages/Contact.tsx`. There is no mail backend: the form
  writes a `mailto:` to support@veil.in.th and opens the visitor's email app.
- `*` → `src/pages/NotFound.tsx`, which sets `noindex`.

Veil is an independent project operated by four people. The landing site lists
support@veil.in.th, Facebook (facebook.com/veilapp), and Instagram
(www.instagram.com/veil.in.th). Use `SOCIAL` in `src/content/site.ts` as the source
for visible social links and `LEGAL_CONTACT` in the same file for the service
provider, data controller, and postal contact used across the contact and legal
pages. In the app, users can request a data copy under Settings → Data & privacy.

Cloudflare Pages serves each public route from its own flat HTML file. The build
writes permanent redirects for legacy paths and a top-level `404.html` so missing
URLs return HTTP 404. Test those rules with `wrangler pages dev dist`.

There is no auth and no API client here. Every call to action is an outbound
link to `https://app.veil.in.th`; sign-in happens entirely in that app.

### Copy lives in one place

Product stories and FAQ live in `src/content/site.ts`, `src/content/site-th.ts`,
`src/content/faq.ts`, and `src/content/faq-th.ts`. FAQ structured data uses the
same entries as the page. Share the public price reference from
`src/content/pricing.ts` with the terms and pricing table. Update that reference
when publishing new prices in Veil Admin. The app shows the live catalog before
payment. See `../veil/docs/PRICING-PLANS.md` and `../veil-microservice/docs/BILLING.md`.

The encryption source is `../veil/CLAUDE.md` under Encryption. Private chats and
calls use end-to-end encryption. For Space chat, threads, Cross-Space chat, and
meeting media, the claim applies to conversations using MLS. Earlier messages,
whiteboards, Task Board items, Blog posts, and Forum titles use keys Veil
manages. Keep the homepage, FAQ, and legal notices consistent.

### Motion

The look comes from `../veil/DESIGN.md` (Veil Flow): neutral surfaces, hairlines,
flat fills and one Vermilion action, with 3D and motion on top.
Read `docs/LANDING-EXPERIENCE.md` before changing the home page: it records the
visual language, the scroll choreography and the rendering architecture.
Framer Motion moves the DOM. `src/components/landing/scene/` renders one
decorative canvas behind section content, and every object in it has a CSS or
image stand-in for loading, missing WebGL and reduced motion.
Clips in `src/components/landing/clip.tsx` follow the page theme and begin
playing when they near the screen. They use a WebM source with an HEVC MP4
fallback. Reduced motion keeps autoplay clips on their posters.

### Theming

Light and dark, class-based (`.dark` on `<html>`), mirroring the app's
skeuomorphic tokens. An inline script in `index.html` picks the theme before
first paint; `src/lib/theme.ts` is the store and `src/hooks/use-theme.ts` the
reader. Composite surfaces (`.veil-card`, `.veil-well`, `.veil-bar`,
`.veil-chip`, `.veil-aurora`, `.veil-gradient-text`) are defined once in
`src/global.css` — use them instead of writing gradients or shadows inline, and
always style both themes.

### SEO

`index.html` carries the default title, description, Open Graph tags and the
Organization/WebSite/SoftwareApplication JSON-LD. Per-route metadata comes from
`src/components/seo.tsx`, which relies on React 19 hoisting `title`/`meta`/`link`
into `<head>`. `public/sitemap.xml` lists the five canonical URLs.

Thai and English titles and descriptions for indexable routes live in
`src/content/route-meta.ts`. The `route-heads` plugin in `vite.config.ts` reads
it at build time and writes `dist/<route>.html` with that route's head, so
crawlers that skip JS (Facebook, LinkedIn, Slack) get the right tags. Each page also gets a Thai
summary in `noscript`. React renders the full body. Bump `lastmod` in the
sitemap when a page's content changes.

## Code Style

- Path alias: `@/` maps to `src/` (configured in both vite.config.ts and tsconfig)
- Prettier: no semicolons, single quotes, 120 char line width, Tailwind class sorting plugin
- ESLint enforces: no console, no nested ternaries, no negated conditions, require-await, prefer-const
- Components use default exports with function declarations

## Claude Code tooling

`.claude/` is committed. Two hooks run automatically: prettier on every edited
file, and a guard rejecting `npm`/`yarn`/`bun` installs since this repo is
pnpm-only.

Unlike `veil`, `pnpm build` here runs `tsc -b` first, so a type error does fail
the build.

## Agent skills

### Issue tracker

Issues are tracked in this repository's GitHub project. See `docs/agents/issue-tracker.md`.

### Triage labels

Agent workflows use the default five-label triage vocabulary. See `docs/agents/triage-labels.md`.

### Domain docs

Domain documentation uses a single-context layout. See `docs/agents/domain.md`.
