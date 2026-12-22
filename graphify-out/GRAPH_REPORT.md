# Graph Report - veil-landing  (2026-12-22)

## Corpus Check
- 103 files · ~168,376 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .woff2 5, (none) 2, .ico 1)

## Summary
- 1130 nodes · 2239 edges · 34 communities (32 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aa801d1f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- solid.ts
- line.ts
- legal-layout.tsx
- channels.tsx
- veil-landing.tsx
- theme.ts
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
- editorial-shell.tsx
- toolbar.variants.ts
- dropdown.variants.ts
- Pricing.tsx
- TermsOfService.tsx
- cn
- dropdown-menu.tsx
- dropdown-select.tsx
- NotFound.tsx
- textarea.tsx
- animated-controls.tsx
- typography.tsx
- Contact.tsx
- App.tsx
- spatial-stage.tsx
- input.tsx
- vite.config.ts

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 49 edges
2. `cn()` - 47 edges
3. `react` - 41 edges
4. `EditorialShell()` - 29 edges
5. `framer-motion` - 27 edges
6. `compilerOptions` - 22 edges
7. `Clip()` - 21 edges
8. `VeilLanding()` - 21 edges
9. `useLandingReducedMotion()` - 20 edges
10. `Typography` - 20 edges

## Surprising Connections (you probably didn't know these)
- `useTheme()` --indirect_call--> `getTheme()`  [INFERRED]
  src/hooks/use-theme.ts → src/lib/theme.ts
- `useTheme()` --indirect_call--> `subscribeToTheme()`  [INFERRED]
  src/hooks/use-theme.ts → src/lib/theme.ts
- `CrossSpaceSection()` --calls--> `connection()`  [EXTRACTED]
  src/components/landing/sections/cross-space.tsx → src/components/landing/choreography.ts
- `SpaceSection()` --calls--> `deckDepth()`  [EXTRACTED]
  src/components/landing/sections/space.tsx → src/components/landing/choreography.ts
- `read()` --calls--> `heroPose()`  [EXTRACTED]
  src/components/landing/hero.tsx → src/components/landing/choreography.ts

## Import Cycles
- None detected.

## Communities (34 total, 2 thin omitted)

### Community 0 - "solid.ts"
Cohesion: 0.01
Nodes (246): ActivitySolid, ArrowBigUpSolid, ArrowDownAZSolid, ArrowDownNarrowWideSolid, ArrowDownSolid, ArrowDownWideNarrowSolid, ArrowDownZASolid, ArrowLeftRightSolid (+238 more)

### Community 1 - "line.ts"
Cohesion: 0.01
Nodes (218): Activity, ArrowBigUp, ArrowLeftRight, ArrowUp, ArrowUpDown, AtSign, AudioLines, BadgeCheck (+210 more)

### Community 2 - "legal-layout.tsx"
Cohesion: 0.25
Nodes (9): react-router-dom, FileText, ShieldCheck, Props, arrive, reveal, renderInline(), renderLegalMarkdown() (+1 more)

### Community 3 - "channels.tsx"
Cohesion: 0.06
Nodes (33): channelIconMap, ChannelType, protectedChannelIconMap, protectedSolidMap, solidMap, BlogIcon, BlogProtectedIcon, ChatIcon (+25 more)

### Community 4 - "veil-landing.tsx"
Cohesion: 0.07
Nodes (76): framer-motion, react, ChannelIcon, ArrowDown, ArrowUpRight, LockKeyhole, Plus, Clip() (+68 more)

### Community 5 - "theme.ts"
Cohesion: 0.06
Nodes (26): check, declarations(), extract(), files, geometry, imports, shared, createTrail() (+18 more)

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
Cohesion: 0.06
Nodes (68): @react-three/fiber, three, Box, clamp(), connection(), deckDepth(), DEVICE, heroPose() (+60 more)

### Community 12 - "index.ts"
Cohesion: 0.17
Nodes (12): ChannelIconProps, createIcon(), IconNode, IconProps, OPACITY, VeilIcon, VeilIconComponent, VeilIconProps (+4 more)

### Community 13 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 14 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, sync:veil-ui

### Community 17 - "editorial-shell.tsx"
Cohesion: 0.23
Nodes (13): ArrowRight, Menu, Moon, Sun, X, EditorialShell(), MotionButton, DropdownMenuContent (+5 more)

### Community 18 - "toolbar.variants.ts"
Cohesion: 0.09
Nodes (24): ArrowDownAZ, ArrowDownNarrowWide, ArrowDownWideNarrow, ArrowDownZA, CalendarArrowDown, CalendarArrowUp, ButtonGroup(), ButtonGroupItem() (+16 more)

### Community 19 - "dropdown.variants.ts"
Cohesion: 0.11
Nodes (18): contextMenuAvailableSpaceVars, contextMenuContentStyles, contextMenuDangerItemStyles, contextMenuItemStyles, dashboardRowStyles, itemDepthCheckedStyles, itemDepthHighlightedStyles, itemDepthHoverStyles (+10 more)

### Community 20 - "Pricing.tsx"
Cohesion: 0.15
Nodes (14): MotionSegment, Group, Localized, PERSONAL_FEATURES, PERSONAL_PLANS, PLANS, Row, SPACE_FEATURES (+6 more)

### Community 21 - "TermsOfService.tsx"
Cohesion: 0.20
Nodes (16): LegalLayout(), plans, PRIVACY_TH, socials, TERMS_TH, formatPrice, APP_URL, ClipSource (+8 more)

### Community 22 - "cn"
Cohesion: 0.20
Nodes (16): Card, CardContent, CardDescription, CardFooter, CardHeader, CardProps, CardTitle, DropdownMenuLabel (+8 more)

### Community 23 - "dropdown-menu.tsx"
Cohesion: 0.18
Nodes (13): Check, ChevronRight, DropdownMenuCheckboxItem, DropdownMenuItemIndicator, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuRadioOption (+5 more)

### Community 24 - "dropdown-select.tsx"
Cohesion: 0.17
Nodes (13): ChevronDown, FaqItem(), Collapse(), DropdownMenuSubContent, DropdownOption, DropdownSelect(), DropdownSelectProps, dropdownMenuContentStyles (+5 more)

### Community 25 - "NotFound.tsx"
Cohesion: 0.70
Nodes (4): ArrowLeft, FolderOpen, MotionLink, NotFound()

### Community 26 - "textarea.tsx"
Cohesion: 0.33
Nodes (7): TextArea, TextareaProps, colorStyles, sizeStyles, TextareaColor, TextareaSize, textareaVariants()

### Community 27 - "animated-controls.tsx"
Cohesion: 0.24
Nodes (12): Button, ButtonProps, StateLayer(), blendColorStyles, ButtonColor, ButtonSize, ButtonVariant, buttonVariants() (+4 more)

### Community 28 - "typography.tsx"
Cohesion: 0.43
Nodes (6): TypographyProps, colorStyles, hasTextColorClass(), TypographyColor, TypographyVariant, variantStyles

### Community 29 - "Contact.tsx"
Cohesion: 0.19
Nodes (12): Copy, Send, Props, Seo(), MotionCard, MotionInput, MotionTextArea, CONTACT_TOPICS (+4 more)

### Community 30 - "App.tsx"
Cohesion: 0.20
Nodes (15): App(), PreviousEnglishUrl(), PrivacyPolicy, TermsOfService, BASE_PATH, CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH (+7 more)

### Community 31 - "spatial-stage.tsx"
Cohesion: 0.47
Nodes (3): SceneBoundary, SpatialStage(), Stage

### Community 32 - "input.tsx"
Cohesion: 0.33
Nodes (7): Input, InputProps, colorStyles, InputColor, InputSize, inputVariants(), sizeStyles

### Community 38 - "vite.config.ts"
Cohesion: 0.13
Nodes (12): @tailwindcss/vite@^4.1.16, vite@^7.1.7, vite-plugin-eslint2@^5.0.4, vite-tsconfig-paths@^5.1.4, @vitejs/plugin-react@^5.0.4, @tailwindcss/vite, vite, vite-plugin-eslint2 (+4 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `veil-landing.tsx` to `legal-layout.tsx`, `channels.tsx`, `theme.ts`, `package.json`, `dependencies`, `stage.tsx`, `index.ts`, `editorial-shell.tsx`, `toolbar.variants.ts`, `Pricing.tsx`, `cn`, `dropdown-menu.tsx`, `dropdown-select.tsx`, `textarea.tsx`, `animated-controls.tsx`, `typography.tsx`, `Contact.tsx`, `App.tsx`, `spatial-stage.tsx`, `input.tsx`?**
  _High betweenness centrality (0.203) - this node is a cross-community bridge._
- **Should `solid.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008097165991902834 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `input.tsx`, `veil-landing.tsx`, `editorial-shell.tsx`, `toolbar.variants.ts`, `dropdown.variants.ts`, `dropdown-menu.tsx`, `dropdown-select.tsx`, `textarea.tsx`, `animated-controls.tsx`, `typography.tsx`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `line.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0091324200913242 - nodes in this community are weakly interconnected._
- **Why does `createIcon()` connect `index.ts` to `solid.ts`, `line.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `channels.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `veil-landing.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06831683168316832 - nodes in this community are weakly interconnected._