# Graph Report - veil-landing  (2026-12-24)

## Corpus Check
- 122 files · ~181,454 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .woff2 5, (none) 3, .ico 1)

## Summary
- 1311 nodes · 2620 edges · 41 communities (38 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `820d44fa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- solid.ts
- line.ts
- src/components/layout/site-header.tsx
- veil/channels.tsx
- veil-landing.tsx
- dropdown-menu.tsx
- compilerOptions
- compilerOptions
- eslint.config.js
- devDependencies
- dependencies
- objects.tsx
- index.ts
- tsconfig.json
- scripts
- block-non-pnpm-install.sh
- format-edited-file.sh
- Landing experience
- toolbar.variants.ts
- dropdown.variants.ts
- use-keep-place.ts
- kit.ts
- input.tsx
- stage.tsx
- theme.ts
- board.tsx
- textarea.tsx
- cn
- animated-controls.tsx
- createMaterials
- Pricing.tsx
- spatial-stage.tsx
- typography.tsx
- check-thai.mjs
- motion.ts
- createTrail
- prettier-plugin-tailwindcss@^0.7.1
- scene/parts.tsx
- Repository Guide
- Repository Guide
- package.json

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 51 edges
2. `cn()` - 47 edges
3. `react` - 47 edges
4. `framer-motion` - 29 edges
5. `SiteHeader()` - 27 edges
6. `Objects()` - 22 edges
7. `useLandingReducedMotion()` - 22 edges
8. `compilerOptions` - 22 edges
9. `Clip()` - 21 edges
10. `VeilLanding()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Motion` --references--> `detents()`  [INFERRED]
  docs/LANDING-EXPERIENCE.md → src/lib/landing-motion.ts
- `3D` --references--> `corners()`  [INFERRED]
  docs/LANDING-EXPERIENCE.md → src/components/landing/scene/route.ts
- `3D` --references--> `Rig()`  [INFERRED]
  docs/LANDING-EXPERIENCE.md → src/components/landing/scene/stage.tsx
- `Board()` --indirect_call--> `createAnchor()`  [INFERRED]
  src/components/landing/scene/board.tsx → src/components/landing/scene/anchor.ts
- `Objects()` --indirect_call--> `drawScreen()`  [INFERRED]
  src/components/landing/scene/stage.tsx → src/components/landing/scene/matrix.ts

## Import Cycles
- None detected.

## Communities (41 total, 3 thin omitted)

### Community 0 - "solid.ts"
Cohesion: 0.01
Nodes (246): ActivitySolid, ArrowBigUpSolid, ArrowDownAZSolid, ArrowDownNarrowWideSolid, ArrowDownSolid, ArrowDownWideNarrowSolid, ArrowDownZASolid, ArrowLeftRightSolid (+238 more)

### Community 1 - "line.ts"
Cohesion: 0.01
Nodes (220): Activity, ArrowBigUp, ArrowLeftRight, ArrowUp, ArrowUpDown, AtSign, AudioLines, BadgeCheck (+212 more)

### Community 2 - "src/components/layout/site-header.tsx"
Cohesion: 0.11
Nodes (21): ArrowRight, Menu, X, FaqItem(), NavMarkers(), Bars(), fade, part (+13 more)

### Community 3 - "veil/channels.tsx"
Cohesion: 0.06
Nodes (33): channelIconMap, ChannelType, protectedChannelIconMap, protectedSolidMap, solidMap, BlogIcon, BlogProtectedIcon, ChatIcon (+25 more)

### Community 4 - "veil-landing.tsx"
Cohesion: 0.09
Nodes (63): framer-motion, react, ChannelIcon, ArrowDown, LockKeyhole, Plus, Clip(), Annotations() (+55 more)

### Community 5 - "dropdown-menu.tsx"
Cohesion: 0.14
Nodes (23): Check, ChevronDown, ChevronRight, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItemIndicator, DropdownMenuLabel, DropdownMenuPortal (+15 more)

### Community 6 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+15 more)

### Community 7 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 8 - "eslint.config.js"
Cohesion: 0.13
Nodes (14): eslint-config-prettier@^10.1.8, @eslint/js@^9.36.0, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.22, globals@^16.4.0, typescript-eslint@^8.45.0, eslint-config-prettier (+6 more)

### Community 9 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^9.36.0, eslint-plugin-prettier@^5.5.4, prettier@^3.6.2, @types/react@^19.1.16, @types/react-dom@^19.1.9, typescript@~5.9.3, vite@^7.1.7 (+9 more)

### Community 10 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, clsx@^2.1.1, framer-motion@^14.14.0, @radix-ui/react-dropdown-menu@2.1.16, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.14.2, @react-three/fiber@^9.8.2 (+10 more)

### Community 11 - "objects.tsx"
Cohesion: 0.17
Nodes (21): Box, clamp(), connection(), deckDepth(), heroPose(), inboxPose(), mix(), phase() (+13 more)

### Community 12 - "index.ts"
Cohesion: 0.17
Nodes (12): ChannelIconProps, createIcon(), IconNode, IconProps, OPACITY, VeilIcon, VeilIconComponent, VeilIconProps (+4 more)

### Community 13 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 14 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, sync:veil-ui

### Community 17 - "Landing experience"
Cohesion: 0.05
Nodes (36): Content and accessibility, Density and space, Design guidelines, Motion, Restraint, Review checklist, Component contract, Depth mapping (+28 more)

### Community 18 - "toolbar.variants.ts"
Cohesion: 0.09
Nodes (23): ArrowDownAZ, ArrowDownNarrowWide, ArrowDownWideNarrow, ArrowDownZA, CalendarArrowDown, CalendarArrowUp, ButtonGroup(), ButtonGroupItemProps (+15 more)

### Community 19 - "dropdown.variants.ts"
Cohesion: 0.08
Nodes (24): DropdownOption, DropdownSelectProps, contextMenuAvailableSpaceVars, contextMenuContentStyles, contextMenuDangerItemStyles, contextMenuItemStyles, dashboardRowStyles, dropdownAvailableSpaceVars (+16 more)

### Community 20 - "use-keep-place.ts"
Cohesion: 0.50
Nodes (8): clamp(), find(), Place, restore(), stickyParent(), trackOf(), useKeepPlace(), view()

### Community 21 - "kit.ts"
Cohesion: 0.13
Nodes (18): DEVICE, BUTTON, createGeometry(), Draw, ETCHING, extrude(), Finish, FITTINGS (+10 more)

### Community 22 - "input.tsx"
Cohesion: 0.33
Nodes (7): Input, InputProps, colorStyles, InputColor, InputSize, inputVariants(), sizeStyles

### Community 23 - "stage.tsx"
Cohesion: 0.16
Nodes (18): @react-three/fiber, createAnchor(), createStudio(), WALL, Cable(), cableMaterial(), createRows(), PrivateLink() (+10 more)

### Community 24 - "theme.ts"
Cohesion: 0.14
Nodes (15): getTheme(), listeners, notifyTheme(), onSystemChange(), prefersDark(), readStoredTheme(), resolveInitialTheme(), setTheme() (+7 more)

### Community 25 - "board.tsx"
Cohesion: 0.24
Nodes (17): Board(), createLine(), ribbons(), corners(), gap(), Layout, layRoute(), levelAt() (+9 more)

### Community 26 - "textarea.tsx"
Cohesion: 0.33
Nodes (7): TextArea, TextareaProps, colorStyles, sizeStyles, TextareaColor, TextareaSize, textareaVariants()

### Community 27 - "cn"
Cohesion: 0.24
Nodes (14): Card, CardContent, CardDescription, CardFooter, CardHeader, CardProps, CardTitle, Typography (+6 more)

### Community 28 - "animated-controls.tsx"
Cohesion: 0.21
Nodes (13): ActionLink(), Button, ButtonProps, ButtonGroupItem(), StateLayer(), blendColorStyles, ButtonColor, ButtonSize (+5 more)

### Community 29 - "createMaterials"
Cohesion: 0.18
Nodes (13): canvasTexture(), createMaterials(), etched(), flat(), matte(), shell(), token(), drawMark() (+5 more)

### Community 30 - "Pricing.tsx"
Cohesion: 0.05
Nodes (76): react-router-dom, App(), PreviousEnglishUrl(), PrivacyPolicy, TermsOfService, ArrowLeft, ArrowUpRight, Copy (+68 more)

### Community 31 - "spatial-stage.tsx"
Cohesion: 0.39
Nodes (4): SceneBoundary, SpatialStage(), Stage, standIn()

### Community 32 - "typography.tsx"
Cohesion: 0.43
Nodes (6): TypographyProps, colorStyles, hasTextColorClass(), TypographyColor, TypographyVariant, variantStyles

### Community 33 - "check-thai.mjs"
Cohesion: 0.07
Nodes (34): all, english, errors, files(), found, glossary, isText(), leaves() (+26 more)

### Community 34 - "motion.ts"
Cohesion: 0.12
Nodes (15): Collapse(), Content, SubContent, disclosureMotion(), drawerEndMotion, drawerMotion, DURATION, EASE (+7 more)

### Community 35 - "createTrail"
Cohesion: 0.18
Nodes (5): createBrush(), createTrail(), stamp(), Point, paths

### Community 37 - "scene/parts.tsx"
Cohesion: 0.33
Nodes (10): three, roundedPath(), slab(), createFrame(), Display(), fit(), Keys(), PartProps (+2 more)

### Community 51 - "Repository Guide"
Cohesion: 0.11
Nodes (17): Agent skills, Architecture, Claude Code tooling, Code Style, Commands, Copy lives in one place, Domain docs, Graphify Workflow (+9 more)

### Community 52 - "Repository Guide"
Cohesion: 0.11
Nodes (17): Agent skills, Architecture, Claude Code tooling, Code Style, Commands, Copy lives in one place, Domain docs, Graphify Workflow (+9 more)

### Community 72 - "package.json"
Cohesion: 0.15
Nodes (12): @types/node@^24.6.0, @types/three@^0.188.0, vite-plugin-eslint2@^5.0.4, @vitejs/plugin-react@^5.0.4, name, private, type, version (+4 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `veil-landing.tsx` to `src/components/layout/site-header.tsx`, `veil/channels.tsx`, `dropdown-menu.tsx`, `dependencies`, `objects.tsx`, `index.ts`, `toolbar.variants.ts`, `dropdown.variants.ts`, `use-keep-place.ts`, `kit.ts`, `input.tsx`, `stage.tsx`, `board.tsx`, `textarea.tsx`, `cn`, `animated-controls.tsx`, `Pricing.tsx`, `spatial-stage.tsx`, `typography.tsx`, `motion.ts`, `scene/parts.tsx`, `package.json`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **Should `solid.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008097165991902834 - nodes in this community are weakly interconnected._
- **Why does `detents()` connect `veil-landing.tsx` to `Landing experience`, `Pricing.tsx`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `line.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.00904977375565611 - nodes in this community are weakly interconnected._
- **Should `src/components/layout/site-header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11396011396011396 - nodes in this community are weakly interconnected._
- **Should `veil/channels.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `veil-landing.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08522588522588523 - nodes in this community are weakly interconnected._