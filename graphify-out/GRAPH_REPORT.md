# Graph Report - veil-landing  (2026-12-12)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 771 nodes · 1095 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `26548b05`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- solid.ts
- line.ts
- editorial-shell.tsx
- channels.tsx
- veil-landing.tsx
- theme.ts
- compilerOptions
- compilerOptions
- eslint.config.js
- vite.config.ts
- dependencies
- devDependencies
- package.json
- tsconfig.json
- scripts
- block-non-pnpm-install.sh
- format-edited-file.sh

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 22 edges
2. `compilerOptions` - 18 edges
3. `EditorialShell()` - 16 edges
4. `VeilLanding()` - 16 edges
5. `Clip()` - 12 edges
6. `react` - 12 edges
7. `LegalLayout()` - 10 edges
8. `Contact()` - 10 edges
9. `ArrowUpRight` - 10 edges
10. `framer-motion` - 10 edges

## Surprising Connections (you probably didn't know these)
- `VeilLanding()` --calls--> `EditorialShell()`  [EXTRACTED]
  src/components/landing/veil-landing.tsx → src/components/layout/editorial-shell.tsx
- `EditorialShell()` --calls--> `ThemeToggle()`  [EXTRACTED]
  src/components/layout/editorial-shell.tsx → src/components/ui/theme-toggle.tsx
- `LegalLayout()` --calls--> `ChevronDown`  [EXTRACTED]
  src/components/legal/legal-layout.tsx → src/assets/icons/veil/line.ts
- `Home()` --calls--> `VeilLanding()`  [EXTRACTED]
  src/pages/Home.tsx → src/components/landing/veil-landing.tsx
- `Clip()` --calls--> `useTheme()`  [EXTRACTED]
  src/components/landing/clip.tsx → src/hooks/use-theme.ts

## Import Cycles
- None detected.

## Communities (17 total, 2 thin omitted)

### Community 0 - "solid.ts"
Cohesion: 0.01
Nodes (246): ActivitySolid, ArrowBigUpSolid, ArrowDownAZSolid, ArrowDownNarrowWideSolid, ArrowDownSolid, ArrowDownWideNarrowSolid, ArrowDownZASolid, ArrowLeftRightSolid (+238 more)

### Community 1 - "line.ts"
Cohesion: 0.01
Nodes (225): Activity, ArrowBigUp, ArrowDownAZ, ArrowDownNarrowWide, ArrowDownWideNarrow, ArrowDownZA, ArrowLeftRight, ArrowUp (+217 more)

### Community 2 - "editorial-shell.tsx"
Cohesion: 0.09
Nodes (40): framer-motion, react, react-router-dom, App(), ArrowLeft, ArrowRight, ArrowUpRight, Check (+32 more)

### Community 3 - "channels.tsx"
Cohesion: 0.05
Nodes (44): channelIconMap, ChannelIconProps, protectedChannelIconMap, protectedSolidMap, solidMap, createIcon(), IconNode, IconProps (+36 more)

### Community 4 - "veil-landing.tsx"
Cohesion: 0.13
Nodes (35): ChannelIcon, ChannelType, ArrowDown, ChevronDown, LockKeyhole, Webhook, Clip(), AppsSection() (+27 more)

### Community 5 - "theme.ts"
Cohesion: 0.14
Nodes (19): Moon, Sun, ThemeToggle(), useTheme(), getTheme(), listeners, prefersDark(), readStoredTheme() (+11 more)

### Community 6 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+15 more)

### Community 7 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 8 - "eslint.config.js"
Cohesion: 0.13
Nodes (14): eslint-config-prettier@^10.1.8, @eslint/js@^9.36.0, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.22, globals@^16.4.0, typescript-eslint@^8.45.0, eslint-config-prettier (+6 more)

### Community 9 - "vite.config.ts"
Cohesion: 0.14
Nodes (10): vite@^7.1.7, vite-plugin-eslint2@^5.0.4, vite-tsconfig-paths@^5.1.4, @vitejs/plugin-react@^5.0.4, vite, vite-plugin-eslint2, vite-tsconfig-paths, @vitejs/plugin-react (+2 more)

### Community 10 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, clsx@^2.1.1, framer-motion@^14.14.0, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.14.2, tailwind-merge@^3.5.0, tailwindcss@^4.1.16 (+6 more)

### Community 11 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, eslint@^9.36.0, eslint-plugin-prettier@^5.5.4, prettier@^3.6.2, prettier-plugin-tailwindcss@^0.7.1, @types/react@^19.1.16, typescript@~5.9.3, eslint (+5 more)

### Community 12 - "package.json"
Cohesion: 0.22
Nodes (8): @types/node@^24.6.0, @types/react-dom@^19.1.9, name, private, type, version, @types/node, @types/react-dom

### Community 13 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 14 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `editorial-shell.tsx` to `channels.tsx`, `veil-landing.tsx`, `theme.ts`, `dependencies`, `package.json`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `solid.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008097165991902834 - nodes in this community are weakly interconnected._
- **Why does `createIcon()` connect `channels.tsx` to `solid.ts`, `line.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `line.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008849557522123894 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `eslint.config.js`, `vite.config.ts`, `package.json`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `editorial-shell.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09195402298850575 - nodes in this community are weakly interconnected._
- **Should `channels.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04846938775510204 - nodes in this community are weakly interconnected._