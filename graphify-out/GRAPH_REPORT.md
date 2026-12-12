# Graph Report - veil-landing  (2026-12-13)

## Corpus Check
- 75 files · ~153,753 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .woff2 4, (none) 2, .ico 1)

## Summary
- 993 nodes · 1743 edges · 36 communities (32 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d315b1e9`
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
- devDependencies
- dependencies
- sync-veil-ui.mjs
- index.ts
- tsconfig.json
- scripts
- block-non-pnpm-install.sh
- format-edited-file.sh
- package.json
- toolbar.variants.ts
- dropdown.variants.ts
- Pricing.tsx
- cn
- dropdown-menu.tsx
- animated-controls.tsx
- input.tsx
- textarea.tsx
- TermsOfService.tsx
- typography.tsx
- dropdown-select.tsx
- Contact.tsx
- App.tsx
- NotFound.tsx
- routes.ts
- react-router-dom
- routeHeads

## God Nodes (most connected - your core abstractions)
1. `cn()` - 44 edges
2. `useLanguage()` - 39 edges
3. `EditorialShell()` - 28 edges
4. `react` - 26 edges
5. `compilerOptions` - 22 edges
6. `Typography` - 19 edges
7. `VeilLanding()` - 18 edges
8. `compilerOptions` - 18 edges
9. `framer-motion` - 17 edges
10. `Contact()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `DropdownMenuLabel` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dropdown-menu.tsx → src/lib/utils.ts
- `DropdownMenuSeparator` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dropdown-menu.tsx → src/lib/utils.ts
- `Title()` --calls--> `Typography`  [EXTRACTED]
  src/components/landing/veil-landing.tsx → src/components/ui/typography.tsx
- `Hero()` --calls--> `ArrowDown`  [EXTRACTED]
  src/components/landing/veil-landing.tsx → src/assets/icons/veil/line.ts
- `Hero()` --calls--> `ArrowUpRight`  [EXTRACTED]
  src/components/landing/veil-landing.tsx → src/assets/icons/veil/line.ts

## Import Cycles
- None detected.

## Communities (36 total, 4 thin omitted)

### Community 0 - "solid.ts"
Cohesion: 0.01
Nodes (246): ActivitySolid, ArrowBigUpSolid, ArrowDownAZSolid, ArrowDownNarrowWideSolid, ArrowDownSolid, ArrowDownWideNarrowSolid, ArrowDownZASolid, ArrowLeftRightSolid (+238 more)

### Community 1 - "line.ts"
Cohesion: 0.01
Nodes (217): Activity, ArrowBigUp, ArrowLeftRight, ArrowUp, ArrowUpDown, AtSign, AudioLines, BadgeCheck (+209 more)

### Community 2 - "editorial-shell.tsx"
Cohesion: 0.16
Nodes (19): ArrowRight, FileText, Menu, Moon, ShieldCheck, Sun, X, VeilLogo() (+11 more)

### Community 3 - "channels.tsx"
Cohesion: 0.06
Nodes (33): channelIconMap, ChannelType, protectedChannelIconMap, protectedSolidMap, solidMap, BlogIcon, BlogProtectedIcon, ChatIcon (+25 more)

### Community 4 - "veil-landing.tsx"
Cohesion: 0.08
Nodes (54): ChannelIcon, LockKeyhole, Pause, Play, Clip(), AppRail(), AppsSection(), Bridge() (+46 more)

### Community 5 - "theme.ts"
Cohesion: 0.26
Nodes (13): useTheme(), applyTheme(), getTheme(), listeners, prefersDark(), readStoredTheme(), resolveInitialTheme(), setTheme() (+5 more)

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
Nodes (17): devDependencies, eslint@^9.36.0, eslint-plugin-prettier@^5.5.4, prettier@^3.6.2, @types/node@^24.6.0, @types/react-dom@^19.1.9, vite@^7.1.7, vite-tsconfig-paths@^5.1.4 (+9 more)

### Community 10 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, clsx@^2.1.1, framer-motion@^14.14.0, @radix-ui/react-dropdown-menu@2.1.16, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.14.2, tailwind-merge@^3.5.0 (+8 more)

### Community 11 - "sync-veil-ui.mjs"
Cohesion: 0.14
Nodes (8): check, declarations(), extract(), files, geometry, imports, shared, paths

### Community 12 - "index.ts"
Cohesion: 0.20
Nodes (12): ChannelIconProps, createIcon(), IconNode, IconProps, OPACITY, VeilIcon, VeilIconComponent, VeilIconProps (+4 more)

### Community 13 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 14 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, sync:veil-ui

### Community 17 - "package.json"
Cohesion: 0.15
Nodes (12): prettier-plugin-tailwindcss@^0.7.1, @types/react@^19.1.16, typescript@~5.9.3, vite-plugin-eslint2@^5.0.4, name, private, type, version (+4 more)

### Community 18 - "toolbar.variants.ts"
Cohesion: 0.09
Nodes (23): ArrowDownAZ, ArrowDownNarrowWide, ArrowDownWideNarrow, ArrowDownZA, CalendarArrowDown, CalendarArrowUp, ButtonGroupItem(), ButtonGroupItemProps (+15 more)

### Community 19 - "dropdown.variants.ts"
Cohesion: 0.11
Nodes (18): contextMenuAvailableSpaceVars, contextMenuContentStyles, contextMenuDangerItemStyles, contextMenuItemStyles, dashboardRowStyles, itemDepthCheckedStyles, itemDepthHighlightedStyles, itemDepthHoverStyles (+10 more)

### Community 20 - "Pricing.tsx"
Cohesion: 0.14
Nodes (18): ArrowDown, MotionSegment, ButtonGroup(), Group, Localized, PERSONAL_FEATURES, PERSONAL_PLANS, PLANS (+10 more)

### Community 22 - "cn"
Cohesion: 0.21
Nodes (16): Card, CardContent, CardDescription, CardFooter, CardHeader, CardProps, CardTitle, DropdownMenuRadioItem (+8 more)

### Community 23 - "dropdown-menu.tsx"
Cohesion: 0.15
Nodes (15): ChevronRight, DropdownMenuContent, DropdownMenuItemIndicator, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioOption, DropdownMenuSeparator (+7 more)

### Community 24 - "animated-controls.tsx"
Cohesion: 0.19
Nodes (15): Check, ActionLink(), Button, ButtonProps, StateLayer(), DropdownMenuCheckboxItem, blendColorStyles, ButtonColor (+7 more)

### Community 25 - "input.tsx"
Cohesion: 0.33
Nodes (7): Input, InputProps, colorStyles, InputColor, InputSize, inputVariants(), sizeStyles

### Community 26 - "textarea.tsx"
Cohesion: 0.33
Nodes (7): TextArea, TextareaProps, colorStyles, sizeStyles, TextareaColor, TextareaSize, textareaVariants()

### Community 27 - "TermsOfService.tsx"
Cohesion: 0.19
Nodes (16): LegalLayout(), plans, PRIVACY_TH, socials, TERMS_TH, formatPrice, ROUTE_META, LEGAL_CONTACT (+8 more)

### Community 28 - "typography.tsx"
Cohesion: 0.43
Nodes (6): TypographyProps, colorStyles, hasTextColorClass(), TypographyColor, TypographyVariant, variantStyles

### Community 29 - "dropdown-select.tsx"
Cohesion: 0.17
Nodes (11): framer-motion, ChevronDown, FaqItem(), Collapse(), DropdownOption, DropdownSelectProps, dropdownMenuContentStyles, dropdownSelectTriggerStyles (+3 more)

### Community 30 - "Contact.tsx"
Cohesion: 0.21
Nodes (11): Copy, Send, MotionCard, MotionInput, MotionTextArea, CONTACT_TOPICS, CONTACT_TOPICS_TH, ActionState (+3 more)

### Community 31 - "App.tsx"
Cohesion: 0.29
Nodes (9): react, App(), PreviousEnglishUrl(), PrivacyPolicy, TermsOfService, Language, LanguageContext, readLanguage() (+1 more)

### Community 32 - "NotFound.tsx"
Cohesion: 0.33
Nodes (8): ArrowLeft, ArrowUpRight, FolderOpen, Props, Seo(), Home(), MotionLink, NotFound()

### Community 33 - "routes.ts"
Cohesion: 0.52
Nodes (5): BASE_PATH, CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH

### Community 34 - "react-router-dom"
Cohesion: 0.60
Nodes (4): react-router-dom, renderInline(), renderLegalMarkdown(), flushBullets()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.tsx` to `editorial-shell.tsx`, `channels.tsx`, `veil-landing.tsx`, `theme.ts`, `react-router-dom`, `dependencies`, `index.ts`, `package.json`, `toolbar.variants.ts`, `Pricing.tsx`, `cn`, `dropdown-menu.tsx`, `animated-controls.tsx`, `input.tsx`, `textarea.tsx`, `typography.tsx`, `dropdown-select.tsx`, `Contact.tsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `solid.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.008097165991902834 - nodes in this community are weakly interconnected._
- **Why does `createIcon()` connect `index.ts` to `solid.ts`, `line.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `line.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.009174311926605505 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `editorial-shell.tsx`, `veil-landing.tsx`, `toolbar.variants.ts`, `dropdown.variants.ts`, `Pricing.tsx`, `dropdown-menu.tsx`, `animated-controls.tsx`, `input.tsx`, `textarea.tsx`, `typography.tsx`, `dropdown-select.tsx`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `channels.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `veil-landing.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07589285714285714 - nodes in this community are weakly interconnected._