# Graph Report - veil-landing  (2026-12-22)

## Corpus Check
- 104 files · ~170,331 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .woff2 5, (none) 2, .ico 1)

## Summary
- 1138 nodes · 2266 edges · 35 communities (32 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `016a25bb`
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
- package.json
- NotFound.tsx
- textarea.tsx
- animated-controls.tsx
- typography.tsx
- Contact.tsx
- App.tsx
- spatial-stage.tsx
- input.tsx
- prettier-plugin-tailwindcss@^0.7.1
- vite.config.ts

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 49 edges
2. `cn()` - 47 edges
3. `react` - 42 edges
4. `EditorialShell()` - 29 edges
5. `framer-motion` - 27 edges
6. `Objects()` - 23 edges
7. `compilerOptions` - 22 edges
8. `VeilLanding()` - 21 edges
9. `Clip()` - 21 edges
10. `useLandingReducedMotion()` - 20 edges

## Surprising Connections (you probably didn't know these)
- `DropdownMenuLabel` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dropdown-menu.tsx → src/lib/utils.ts
- `DropdownMenuSeparator` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dropdown-menu.tsx → src/lib/utils.ts
- `useTheme()` --indirect_call--> `getTheme()`  [INFERRED]
  src/hooks/use-theme.ts → src/lib/theme.ts
- `useTheme()` --indirect_call--> `subscribeToTheme()`  [INFERRED]
  src/hooks/use-theme.ts → src/lib/theme.ts
- `Cable()` --indirect_call--> `createAnchor()`  [INFERRED]
  src/components/landing/scene/objects.tsx → src/components/landing/scene/anchor.ts

## Import Cycles
- None detected.

## Communities (35 total, 3 thin omitted)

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
Cohesion: 0.06
Nodes (79): framer-motion, react, ChannelIcon, ArrowDown, LockKeyhole, Moon, Plus, Sun (+71 more)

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
Nodes (17): devDependencies, eslint@^9.36.0, eslint-plugin-prettier@^5.5.4, prettier@^3.6.2, @types/react@^19.1.16, @types/react-dom@^19.1.9, typescript@~5.9.3, vite@^7.1.7 (+9 more)

### Community 10 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, clsx@^2.1.1, framer-motion@^14.14.0, @radix-ui/react-dropdown-menu@2.1.16, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.14.2, @react-three/fiber@^9.8.2 (+10 more)

### Community 11 - "stage.tsx"
Cohesion: 0.06
Nodes (74): @react-three/fiber, three, Box, clamp(), connection(), deckDepth(), DEVICE, heroPose() (+66 more)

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
Cohesion: 0.27
Nodes (14): ArrowRight, ArrowUpRight, ChevronDown, Menu, X, FaqItem(), EditorialShell(), LegalLayout() (+6 more)

### Community 18 - "toolbar.variants.ts"
Cohesion: 0.09
Nodes (24): ArrowDownAZ, ArrowDownNarrowWide, ArrowDownWideNarrow, ArrowDownZA, CalendarArrowDown, CalendarArrowUp, ButtonGroup(), ButtonGroupItem() (+16 more)

### Community 19 - "dropdown.variants.ts"
Cohesion: 0.10
Nodes (20): contextMenuAvailableSpaceVars, contextMenuContentStyles, contextMenuDangerItemStyles, contextMenuItemStyles, dashboardRowStyles, dropdownAvailableSpaceVars, dropdownMenuItemStyles, itemDepthCheckedStyles (+12 more)

### Community 20 - "Pricing.tsx"
Cohesion: 0.20
Nodes (10): MotionSegment, PERSONAL_FEATURES, PERSONAL_PLANS, SPACE_FEATURES, SPACE_PLANS, Features, FeatureTable(), Interval (+2 more)

### Community 21 - "TermsOfService.tsx"
Cohesion: 0.13
Nodes (22): plans, PRIVACY_TH, socials, TERMS_TH, formatPrice, Group, Localized, PLANS (+14 more)

### Community 22 - "cn"
Cohesion: 0.24
Nodes (14): Card, CardContent, CardDescription, CardFooter, CardHeader, CardProps, CardTitle, Typography (+6 more)

### Community 23 - "dropdown-menu.tsx"
Cohesion: 0.11
Nodes (21): Check, ChevronRight, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItemIndicator, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup (+13 more)

### Community 24 - "package.json"
Cohesion: 0.15
Nodes (12): @types/node@^24.6.0, @types/three@^0.188.0, vite-plugin-eslint2@^5.0.4, @vitejs/plugin-react@^5.0.4, name, private, type, version (+4 more)

### Community 25 - "NotFound.tsx"
Cohesion: 0.36
Nodes (7): ArrowLeft, FolderOpen, Props, Seo(), Home(), MotionLink, NotFound()

### Community 26 - "textarea.tsx"
Cohesion: 0.33
Nodes (7): TextArea, TextareaProps, colorStyles, sizeStyles, TextareaColor, TextareaSize, textareaVariants()

### Community 27 - "animated-controls.tsx"
Cohesion: 0.23
Nodes (12): Button, ButtonProps, StateLayer(), blendColorStyles, ButtonColor, ButtonSize, ButtonVariant, buttonVariants() (+4 more)

### Community 28 - "typography.tsx"
Cohesion: 0.43
Nodes (6): TypographyProps, colorStyles, hasTextColorClass(), TypographyColor, TypographyVariant, variantStyles

### Community 29 - "Contact.tsx"
Cohesion: 0.26
Nodes (9): Copy, Send, MotionCard, MotionInput, MotionTextArea, ActionState, Contact(), submit() (+1 more)

### Community 30 - "App.tsx"
Cohesion: 0.22
Nodes (13): App(), PreviousEnglishUrl(), PrivacyPolicy, TermsOfService, BASE_PATH, CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH (+5 more)

### Community 31 - "spatial-stage.tsx"
Cohesion: 0.47
Nodes (3): SceneBoundary, SpatialStage(), Stage

### Community 32 - "input.tsx"
Cohesion: 0.33
Nodes (7): Input, InputProps, colorStyles, InputColor, InputSize, inputVariants(), sizeStyles

### Community 38 - "vite.config.ts"
Cohesion: 0.33
Nodes (3): ROUTE_META, escape(), routeHeads()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `veil-landing.tsx` to `input.tsx`, `legal-layout.tsx`, `channels.tsx`, `dependencies`, `stage.tsx`, `index.ts`, `editorial-shell.tsx`, `toolbar.variants.ts`, `Pricing.tsx`, `cn`, `dropdown-menu.tsx`, `package.json`, `textarea.tsx`, `animated-controls.tsx`, `typography.tsx`, `Contact.tsx`, `App.tsx`, `spatial-stage.tsx`?**
  _High betweenness centrality (0.223) - this node is a cross-community bridge._
- **Should `solid.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008097165991902834 - nodes in this community are weakly interconnected._
- **Why does `createIcon()` connect `index.ts` to `solid.ts`, `line.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `line.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0091324200913242 - nodes in this community are weakly interconnected._
- **Why does `ArrowUpRight` connect `editorial-shell.tsx` to `line.ts`, `legal-layout.tsx`, `veil-landing.tsx`, `Pricing.tsx`, `NotFound.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `channels.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `veil-landing.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06265143648321218 - nodes in this community are weakly interconnected._