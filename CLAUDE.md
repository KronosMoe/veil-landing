# Repository Guide

## Graphify Workflow

Work from this repository's root. This workflow is mandatory for code investigation and implementation.

**Before implementation**

1. Read `graphify-out/GRAPH_REPORT.md` if present. If `graphify-out/` or its `graph.json` is missing, build the graph first with `graphify .` (the `/graphify .` skill invocation). Exclude `node_modules/`, `dist/`, `build/`, `.next/`, and `.git/` at every depth. Ensure these directory patterns are covered by the defaults or add them to `.graphifyignore`, preserving its existing entries. Keep ignored secrets outside the scan. For a CLI-only build, use `graphify extract .`.
2. Run `graphify query "<task question>"` to locate modules and dependencies. Use `graphify path "<source>" "<target>"` to trace dependencies and `graphify explain "<node>"` to inspect a symbol and its neighbors. These commands use this repository's `graphify-out/graph.json` by default. Assess the blast radius before using `grep`, `rg`, `find`, or broad file reads. Start with the paths identified by the graph and limit further searches to gaps it leaves.

**After implementation**

- Run `graphify . --update` (the `/graphify . --update` skill invocation) after code changes that add, remove, or rename files, modules, classes, functions, or cross-module dependencies. The code-only terminal equivalent is `graphify update .`. Verify that the graph reflects the changes. If the CLI rejects a smaller graph after deletions, rerun `graphify update . --force`.

Keep `AGENTS.md` and `CLAUDE.md` synchronized. Apply every edit to both files in the same change.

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
- **framer-motion** for animations, the local Veil icon kit in
  `src/assets/icons/veil` for icons (preloaded from `src/main.tsx`)
- **pnpm** as package manager

## Architecture

Five routes, defined in `src/App.tsx` with `BrowserRouter`; path constants live
in `src/constants/routes.ts`.

- `/` → `src/pages/Home.tsx`, which renders `src/components/landing/veil-landing.tsx`
  inside the shared header and footer (`src/components/layout/editorial-shell.tsx`).
  The sections, the recorded clips and how to re-record them are described in
  `docs/LANDING-EXPERIENCE.md`.
- `/terms-of-service` and `/privacy-policy` → `src/pages/`, both rendered through
  `src/components/legal/legal-layout.tsx`. Both are written against **Thai law** —
  the privacy page is a PDPA (Personal Data Protection Act B.E. 2562) notice with
  the sections that Act requires, and the terms are governed by Thai law. Keep
  the statutory references intact when editing the copy.
- `/contact` → `src/pages/Contact.tsx`. There is no mail backend: the form
  writes a `mailto:` to support@veil.in.th and opens the visitor's email app.
- `*` → `src/pages/NotFound.tsx`, which sets `noindex`.

Veil is an independent project, not a company. The legal pages and the contact
page name no person, legal entity or postal address. The only contact points are
support@veil.in.th and the "Veil App" accounts on Facebook
(facebook.com/veilapp) and Instagram (a placeholder handle until that account
exists; `SOCIAL` in `src/content/site.ts`). A copy of your data is not an email
topic: the app has Settings → Data & privacy → Download my data.

Because these are real routes rather than hash fragments, the host has to serve
`index.html` for unknown paths — a plain static host without an SPA fallback
will 404 on a direct link to `/privacy-policy`.

There is no auth and no API client here. Every call to action is an outbound
link to `https://app.veil.in.th`; sign-in happens entirely in that app.

### Copy lives in one place

All marketing copy — features, channel types, security steps, FAQ — is data in
`src/content/site.ts`. Components render it; they do not hold strings. The FAQ
section derives its `FAQPage` JSON-LD from the same array, so the rich result
cannot drift from the visible answers.

**Claims about encryption are load-bearing.** The public position is that Veil
is **end-to-end encrypted**, stated plainly, the way Discord or Slack describe
their own transport — content is sealed with AES-256-GCM on the device before it
is sent and stored as ciphertext, and sign-in runs through Veil's own OpenID
Connect provider rather than a bare JWT.

What the copy must *not* do is escalate that into zero-knowledge language —
"only you hold the key", "we are mathematically unable to read this". Veil is
cloud-hosted and manages keys on the user's behalf so that a session on a new
device just works (`veil/src/store/authSlice.ts` receives them at login).
Describing it as E2EE is accurate; describing it as zero-knowledge is not, and
these are legal pages. What is end-to-end encrypted (MLS): private chats, Space
chats, threads and Cross-Space channels, calls started from a private chat, and
meetings in a Space on MLS. What is not: whiteboards, Task Board, Blog posts and
Forum titles, which use keys Veil manages. Keep the landing copy, the FAQ and the
Privacy Notice saying the same thing; `veil/CLAUDE.md` § Encryption is the source.

### Motion

Scroll animation is the main visual device on the homepage. The primitives live
at the top of `veil-landing.tsx`: `Title` (lines rising out of a mask once),
`Stage` (a clip frame that grows in and loses its tilt), and `useSmoothScroll`
for anything scroll-*linked* — `useScroll` + `useTransform` fed through
`useSpring`, so it tracks the scrollbar instead of firing once. Every one of
them honours `useReducedMotion` by dropping the transform.

Product clips go through `src/components/landing/clip.tsx`, which follows the
page theme and plays on a loop from the moment it nears the screen (WebM, with an
HEVC `.mp4` fallback for Safari).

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
into `<head>`. `public/robots.txt` and `public/sitemap.xml` list the four
indexable URLs; add a route there when you add one.

Title and description for the legal and contact routes live in
`src/content/route-meta.ts`. The `route-heads` plugin in `vite.config.ts` reads
it at build time and writes `dist/<route>/index.html` with that route's head, so
crawlers that skip JS (Facebook, LinkedIn, Slack) get the right tags. The body is
still empty until JS runs — it is not full prerendering. Bump `lastmod` in the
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
