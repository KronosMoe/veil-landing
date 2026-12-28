# Graph Report - veil-landing  (2026-12-28)

## Corpus Check
- 115 files · ~181,684 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .woff2 5, (none) 3, .ico 1)

## Summary
- 1317 nodes · 2628 edges · 43 communities (41 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b47cdf5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- solid.ts
- line.ts
- useLanguage
- channels.tsx
- react
- createTrail
- compilerOptions
- compilerOptions
- eslint.config.js
- package.json
- dependencies
- stage.tsx
- index.ts
- tsconfig.json
- scripts
- block-non-pnpm-install.sh
- format-edited-file.sh
- hero.tsx
- toolbar.variants.ts
- dropdown.variants.ts
- Pricing.tsx
- TermsOfService.tsx
- cn
- dropdown-menu.tsx
- theme.ts
- site-header.tsx
- textarea.tsx
- animated-controls.tsx
- typography.tsx
- Contact.tsx
- Pricing.tsx
- package.json
- input.tsx
- check-thai.mjs
- useLanguage
- stage.tsx
- hero.tsx
- veil-landing.tsx
- motion.ts
- App.tsx
- Repository Guide
- Repository Guide
- vite.config.ts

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
- `3D` --references--> `Rig()`  [INFERRED]
  docs/LANDING-EXPERIENCE.md → src/components/landing/scene/stage.tsx
- `3D` --references--> `corners()`  [INFERRED]
  docs/LANDING-EXPERIENCE.md → src/components/landing/scene/route.ts
- `read()` --calls--> `heroPose()`  [EXTRACTED]
  src/components/landing/hero.tsx → src/components/landing/choreography.ts
- `Board()` --indirect_call--> `createAnchor()`  [INFERRED]
  src/components/landing/scene/board.tsx → src/components/landing/scene/anchor.ts

## Import Cycles
- None detected.

## Communities (43 total, 2 thin omitted)

### Community 0 - "solid.ts"
Cohesion: 0.01
Nodes (246): ActivitySolid, ArrowBigUpSolid, ArrowDownAZSolid, ArrowDownNarrowWideSolid, ArrowDownSolid, ArrowDownWideNarrowSolid, ArrowDownZASolid, ArrowLeftRightSolid (+238 more)

### Community 1 - "line.ts"
Cohesion: 0.01
Nodes (222): Activity, ArrowBigUp, ArrowLeftRight, ArrowUp, ArrowUpDown, AtSign, AudioLines, BadgeCheck (+214 more)

### Community 2 - "useLanguage"
Cohesion: 0.11
Nodes (25): ArrowRight, ChevronDown, Menu, X, NavMarkers(), Bars(), fade, part (+17 more)

### Community 3 - "channels.tsx"
Cohesion: 0.06
Nodes (32): channelIconMap, protectedChannelIconMap, protectedSolidMap, solidMap, BlogIcon, BlogProtectedIcon, ChatIcon, ChatProtectedIcon (+24 more)

### Community 4 - "react"
Cohesion: 0.15
Nodes (31): framer-motion, react, ChannelIcon, LockKeyhole, Clip(), AppsSection(), wires(), ChannelsSection() (+23 more)

### Community 5 - "createTrail"
Cohesion: 0.13
Nodes (19): Check, ChevronRight, DropdownMenuCheckboxItem, DropdownMenuItemIndicator, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioItem, DropdownMenuRadioOption (+11 more)

### Community 6 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+15 more)

### Community 7 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 8 - "eslint.config.js"
Cohesion: 0.13
Nodes (14): eslint-config-prettier@^10.1.8, @eslint/js@^9.36.0, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.22, globals@^16.4.0, typescript-eslint@^8.45.0, eslint-config-prettier (+6 more)

### Community 9 - "package.json"
Cohesion: 0.12
Nodes (23): devDependencies, eslint@^9.36.0, eslint-plugin-prettier@^5.5.4, prettier@^3.6.2, prettier-plugin-tailwindcss@^0.7.1, @types/node@^24.6.0, @types/react@^19.1.16, @types/react-dom@^19.1.9 (+15 more)

### Community 10 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, clsx@^2.1.1, framer-motion@^14.14.0, @radix-ui/react-dropdown-menu@2.1.16, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.14.2, @react-three/fiber@^9.8.2 (+8 more)

### Community 11 - "stage.tsx"
Cohesion: 0.16
Nodes (24): @react-three/fiber, Box, clamp(), connection(), deckDepth(), heroPose(), inboxPose(), mix() (+16 more)

### Community 12 - "index.ts"
Cohesion: 0.17
Nodes (12): ChannelIconProps, createIcon(), IconNode, IconProps, OPACITY, VeilIcon, VeilIconComponent, VeilIconProps (+4 more)

### Community 13 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 14 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, sync:veil-ui

### Community 17 - "hero.tsx"
Cohesion: 0.05
Nodes (36): Content and accessibility, Density and space, Design guidelines, Motion, Restraint, Review checklist, Component contract, Depth mapping (+28 more)

### Community 18 - "toolbar.variants.ts"
Cohesion: 0.09
Nodes (24): ArrowDownAZ, ArrowDownNarrowWide, ArrowDownWideNarrow, ArrowDownZA, CalendarArrowDown, CalendarArrowUp, ButtonGroup(), ButtonGroupItem() (+16 more)

### Community 19 - "dropdown.variants.ts"
Cohesion: 0.09
Nodes (21): contextMenuAvailableSpaceVars, contextMenuContentStyles, contextMenuDangerItemStyles, contextMenuItemStyles, dashboardRowStyles, dropdownAvailableSpaceVars, dropdownMenuItemStyles, dropdownSelectTriggerStyles (+13 more)

### Community 20 - "Pricing.tsx"
Cohesion: 0.50
Nodes (8): clamp(), find(), Place, restore(), stickyParent(), trackOf(), useKeepPlace(), view()

### Community 21 - "TermsOfService.tsx"
Cohesion: 0.10
Nodes (25): DEVICE, BUTTON, canvasTexture(), createGeometry(), etched(), Draw, drawMark(), ETCHING (+17 more)

### Community 22 - "cn"
Cohesion: 0.33
Nodes (7): Input, InputProps, colorStyles, InputColor, InputSize, inputVariants(), sizeStyles

### Community 23 - "dropdown-menu.tsx"
Cohesion: 0.25
Nodes (16): three, createAnchor(), roundedPath(), slab(), PrivateLink(), Vault(), createFrame(), Display() (+8 more)

### Community 24 - "theme.ts"
Cohesion: 0.14
Nodes (15): getTheme(), listeners, notifyTheme(), onSystemChange(), prefersDark(), readStoredTheme(), resolveInitialTheme(), setTheme() (+7 more)

### Community 25 - "site-header.tsx"
Cohesion: 0.24
Nodes (17): Board(), createLine(), ribbons(), corners(), gap(), Layout, layRoute(), levelAt() (+9 more)

### Community 26 - "textarea.tsx"
Cohesion: 0.33
Nodes (7): TextArea, TextareaProps, colorStyles, sizeStyles, TextareaColor, TextareaSize, textareaVariants()

### Community 27 - "animated-controls.tsx"
Cohesion: 0.24
Nodes (13): Card, CardContent, CardDescription, CardFooter, CardHeader, CardProps, CardTitle, CardPadding (+5 more)

### Community 28 - "typography.tsx"
Cohesion: 0.22
Nodes (12): Button, ButtonProps, StateLayer(), blendColorStyles, ButtonColor, ButtonSize, ButtonVariant, buttonVariants() (+4 more)

### Community 29 - "Contact.tsx"
Cohesion: 0.43
Nodes (6): createMaterials(), flat(), matte(), shell(), token(), drawWindow()

### Community 30 - "Pricing.tsx"
Cohesion: 0.11
Nodes (26): MotionSegment, plans, PRIVACY_TH, socials, TERMS_TH, formatPrice, Group, Localized (+18 more)

### Community 31 - "package.json"
Cohesion: 0.39
Nodes (4): SceneBoundary, SpatialStage(), Stage, standIn()

### Community 32 - "input.tsx"
Cohesion: 0.43
Nodes (6): TypographyProps, colorStyles, hasTextColorClass(), TypographyColor, TypographyVariant, variantStyles

### Community 33 - "check-thai.mjs"
Cohesion: 0.06
Nodes (39): locations, pages, read(), redirects, urls, all, english, errors (+31 more)

### Community 34 - "useLanguage"
Cohesion: 0.12
Nodes (32): ArrowLeft, ArrowUpRight, Copy, FolderOpen, Send, FaqItem(), EditorialShell(), LegalLayout() (+24 more)

### Community 35 - "stage.tsx"
Cohesion: 0.10
Nodes (13): PINNED, createStudio(), WALL, PagerPose, createBrush(), createPicture(), Pointer, roomy (+5 more)

### Community 36 - "hero.tsx"
Cohesion: 0.10
Nodes (31): ChannelType, ArrowDown, Plus, Annotations(), Hero(), read(), nowhere, PowerOn() (+23 more)

### Community 37 - "veil-landing.tsx"
Cohesion: 0.21
Nodes (12): react-router-dom, VeilLogo(), VeilLogoProps, restingTop(), BASE_PATH, CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH (+4 more)

### Community 38 - "motion.ts"
Cohesion: 0.14
Nodes (15): Collapse(), Content, SubContent, disclosureMotion(), drawerEndMotion, drawerMotion, DURATION, EASE (+7 more)

### Community 39 - "App.tsx"
Cohesion: 0.29
Nodes (9): App(), PreviousEnglishUrl(), PrivacyPolicy, TermsOfService, Language, LanguageContext, readLanguage(), saveLanguage() (+1 more)

### Community 51 - "Repository Guide"
Cohesion: 0.11
Nodes (17): Agent skills, Architecture, Claude Code tooling, Code Style, Commands, Copy lives in one place, Domain docs, Graphify Workflow (+9 more)

### Community 52 - "Repository Guide"
Cohesion: 0.11
Nodes (17): Agent skills, Architecture, Claude Code tooling, Code Style, Commands, Copy lives in one place, Domain docs, Graphify Workflow (+9 more)

### Community 72 - "vite.config.ts"
Cohesion: 0.13
Nodes (12): @tailwindcss/vite@^4.1.16, vite@^7.1.7, vite-plugin-eslint2@^5.0.4, vite-tsconfig-paths@^5.1.4, @vitejs/plugin-react@^5.0.4, @tailwindcss/vite, vite, vite-plugin-eslint2 (+4 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useLanguage`, `channels.tsx`, `createTrail`, `package.json`, `dependencies`, `stage.tsx`, `index.ts`, `toolbar.variants.ts`, `Pricing.tsx`, `TermsOfService.tsx`, `cn`, `dropdown-menu.tsx`, `site-header.tsx`, `textarea.tsx`, `animated-controls.tsx`, `typography.tsx`, `Pricing.tsx`, `package.json`, `input.tsx`, `useLanguage`, `stage.tsx`, `hero.tsx`, `veil-landing.tsx`, `motion.ts`, `App.tsx`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **Should `solid.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008097165991902834 - nodes in this community are weakly interconnected._
- **Why does `detents()` connect `hero.tsx` to `hero.tsx`, `useLanguage`, `react`, `Pricing.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `line.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008968609865470852 - nodes in this community are weakly interconnected._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.11491935483870967 - nodes in this community are weakly interconnected._
- **Should `channels.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._
- **Should `createTrail` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._