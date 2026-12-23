# Graph Report - veil-landing  (2026-12-23)

## Corpus Check
- 111 files · ~178,045 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .woff2 5, (none) 2, .ico 1)

## Summary
- 1210 nodes · 2471 edges · 41 communities (38 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f0e1da93`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- solid.ts
- line.ts
- useLanguage
- channels.tsx
- veil-landing.tsx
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
- App.tsx
- package.json
- input.tsx
- check-thai.mjs
- prettier-plugin-tailwindcss@^0.7.1
- sync-veil-ui.mjs
- motion.ts
- reviewSource
- vite.config.ts
- walk
- collapse.tsx

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 49 edges
2. `cn()` - 47 edges
3. `react` - 45 edges
4. `framer-motion` - 27 edges
5. `SiteHeader()` - 26 edges
6. `Objects()` - 23 edges
7. `compilerOptions` - 22 edges
8. `Clip()` - 21 edges
9. `VeilLanding()` - 21 edges
10. `useLandingReducedMotion()` - 20 edges

## Surprising Connections (you probably didn't know these)
- `DropdownMenuLabel` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dropdown-menu.tsx → src/lib/utils.ts
- `DropdownMenuSeparator` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dropdown-menu.tsx → src/lib/utils.ts
- `plans` --calls--> `formatPrice`  [EXTRACTED]
  src/content/legal-th.ts → src/content/pricing.ts
- `PrivacyPolicy()` --calls--> `LegalLayout()`  [EXTRACTED]
  src/pages/PrivacyPolicy.tsx → src/components/legal/legal-layout.tsx
- `PrivacyPolicy()` --calls--> `useLanguage()`  [EXTRACTED]
  src/pages/PrivacyPolicy.tsx → src/hooks/use-language.ts

## Import Cycles
- None detected.

## Communities (41 total, 3 thin omitted)

### Community 0 - "solid.ts"
Cohesion: 0.01
Nodes (246): ActivitySolid, ArrowBigUpSolid, ArrowDownAZSolid, ArrowDownNarrowWideSolid, ArrowDownSolid, ArrowDownWideNarrowSolid, ArrowDownZASolid, ArrowLeftRightSolid (+238 more)

### Community 1 - "line.ts"
Cohesion: 0.01
Nodes (221): Activity, ArrowBigUp, ArrowLeftRight, ArrowUp, ArrowUpDown, AtSign, AudioLines, BadgeCheck (+213 more)

### Community 2 - "useLanguage"
Cohesion: 0.19
Nodes (20): react-router-dom, ArrowLeft, ArrowUpRight, ChevronDown, FolderOpen, FaqItem(), EditorialShell(), LegalLayout() (+12 more)

### Community 3 - "channels.tsx"
Cohesion: 0.06
Nodes (33): channelIconMap, ChannelType, protectedChannelIconMap, protectedSolidMap, solidMap, BlogIcon, BlogProtectedIcon, ChatIcon (+25 more)

### Community 4 - "veil-landing.tsx"
Cohesion: 0.10
Nodes (49): framer-motion, react, ChannelIcon, CircleAlert, LockKeyhole, Clip(), AppsSection(), wire() (+41 more)

### Community 5 - "createTrail"
Cohesion: 0.15
Nodes (4): createTrail(), stamp(), Point, paths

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
Cohesion: 0.05
Nodes (94): @react-three/fiber, three, Box, clamp(), connection(), deckDepth(), DEVICE, heroPose() (+86 more)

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
Cohesion: 0.16
Nodes (17): ArrowDown, Plus, Annotations(), Hero(), nowhere, PowerOn(), useIntro(), VeilLogo() (+9 more)

### Community 18 - "toolbar.variants.ts"
Cohesion: 0.09
Nodes (23): ArrowDownAZ, ArrowDownNarrowWide, ArrowDownWideNarrow, ArrowDownZA, CalendarArrowDown, CalendarArrowUp, ButtonGroupItem(), ButtonGroupItemProps (+15 more)

### Community 19 - "dropdown.variants.ts"
Cohesion: 0.10
Nodes (19): contextMenuAvailableSpaceVars, contextMenuContentStyles, contextMenuDangerItemStyles, contextMenuItemStyles, dashboardRowStyles, dropdownAvailableSpaceVars, itemDepthCheckedStyles, itemDepthHighlightedStyles (+11 more)

### Community 20 - "Pricing.tsx"
Cohesion: 0.14
Nodes (17): MotionSegment, ButtonGroup(), Group, Localized, PERSONAL_FEATURES, PERSONAL_PLANS, Row, SPACE_FEATURES (+9 more)

### Community 21 - "TermsOfService.tsx"
Cohesion: 0.20
Nodes (14): plans, PRIVACY_TH, socials, TERMS_TH, formatPrice, PLANS, APP_URL, LEGAL_CONTACT (+6 more)

### Community 22 - "cn"
Cohesion: 0.23
Nodes (13): Card, CardContent, CardDescription, CardFooter, CardHeader, CardProps, CardTitle, CardPadding (+5 more)

### Community 23 - "dropdown-menu.tsx"
Cohesion: 0.09
Nodes (25): Check, ChevronRight, DropdownMenuCheckboxItem, DropdownMenuItemIndicator, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem (+17 more)

### Community 24 - "theme.ts"
Cohesion: 0.19
Nodes (13): listeners, notifyTheme(), onSystemChange(), prefersDark(), readStoredTheme(), resolveInitialTheme(), setTheme(), Theme (+5 more)

### Community 25 - "site-header.tsx"
Cohesion: 0.11
Nodes (24): ArrowRight, Menu, X, Bars(), fade, part, Roll(), row (+16 more)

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
Cohesion: 0.21
Nodes (11): Copy, Send, MotionCard, MotionInput, MotionTextArea, CONTACT_TOPICS, CONTACT_TOPICS_TH, ActionState (+3 more)

### Community 30 - "App.tsx"
Cohesion: 0.22
Nodes (13): App(), PreviousEnglishUrl(), PrivacyPolicy, TermsOfService, BASE_PATH, CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH (+5 more)

### Community 31 - "package.json"
Cohesion: 0.15
Nodes (12): @types/node@^24.6.0, @types/three@^0.188.0, vite-plugin-eslint2@^5.0.4, @vitejs/plugin-react@^5.0.4, name, private, type, version (+4 more)

### Community 32 - "input.tsx"
Cohesion: 0.33
Nodes (7): Input, InputProps, colorStyles, InputColor, InputSize, inputVariants(), sizeStyles

### Community 33 - "check-thai.mjs"
Cohesion: 0.11
Nodes (13): all, english, files(), found, glossary, MALFORMED, options, paths (+5 more)

### Community 35 - "sync-veil-ui.mjs"
Cohesion: 0.22
Nodes (7): check, declarations(), extract(), files, geometry, imports, shared

### Community 36 - "motion.ts"
Cohesion: 0.20
Nodes (9): drawerEndMotion, drawerMotion, DURATION, EASE, exitTransition, noticeMotion, scrimMotion, stateTransition (+1 more)

### Community 37 - "reviewSource"
Cohesion: 0.32
Nodes (8): errors, isText(), parse(), reviewSource(), reviewText(), selfTest(), variables(), words()

### Community 38 - "vite.config.ts"
Cohesion: 0.33
Nodes (3): ROUTE_META, escape(), routeHeads()

### Community 39 - "walk"
Cohesion: 0.53
Nodes (6): leaves(), lineOf(), reviewDictionary(), reviewUse(), usedParameters(), walk()

### Community 40 - "collapse.tsx"
Cohesion: 0.70
Nodes (3): Collapse(), disclosureMotion(), useReducedMotion()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `veil-landing.tsx` to `useLanguage`, `channels.tsx`, `dependencies`, `stage.tsx`, `index.ts`, `hero.tsx`, `toolbar.variants.ts`, `Pricing.tsx`, `cn`, `dropdown-menu.tsx`, `site-header.tsx`, `textarea.tsx`, `animated-controls.tsx`, `typography.tsx`, `Contact.tsx`, `App.tsx`, `package.json`, `input.tsx`, `collapse.tsx`?**
  _High betweenness centrality (0.222) - this node is a cross-community bridge._
- **Should `solid.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008097165991902834 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `veil-landing.tsx` to `useLanguage`, `motion.ts`, `collapse.tsx`, `dependencies`, `hero.tsx`, `Pricing.tsx`, `dropdown-menu.tsx`, `site-header.tsx`, `animated-controls.tsx`, `Contact.tsx`, `App.tsx`, `package.json`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `line.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.009009009009009009 - nodes in this community are weakly interconnected._
- **Why does `createIcon()` connect `index.ts` to `solid.ts`, `line.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `channels.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `veil-landing.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10301810865191147 - nodes in this community are weakly interconnected._