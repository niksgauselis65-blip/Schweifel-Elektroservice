# Graph Report - schweifel-elektroservice  (2026-12-08)

## Corpus Check
- 40 files · ~10,694 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 239 nodes · 495 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `06778181`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- app/page.tsx
- steps
- layout.tsx
- cn
- compilerOptions
- sections.tsx
- redirect.tsx
- circuit-field.tsx
- Schweifel Elektroservice – Website
- pruefplakette.tsx
- CLAUDE.md
- datenschutzerklaerung/page.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 27 edges
2. `next` - 20 edges
3. `Home()` - 16 edges
4. `compilerOptions` - 16 edges
5. `site` - 14 edges
6. `react` - 13 edges
7. `buttonVariants` - 12 edges
8. `lucide-react` - 12 edges
9. `PageHero()` - 11 edges
10. `ContactForm()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Verwendete Quellen und Lizenzen` --references--> `cn()`  [INFERRED]
  README.md → lib/utils.ts
- `RootLayout()` --calls--> `Header()`  [EXTRACTED]
  app/layout.tsx → components/header.tsx
- `Kontakt()` --calls--> `ContactForm()`  [EXTRACTED]
  app/kontakt/page.tsx → components/contact-form.tsx
- `Home()` --calls--> `CircuitField()`  [EXTRACTED]
  app/page.tsx → components/circuit-field.tsx
- `Home()` --calls--> `Pruefplakette()`  [EXTRACTED]
  app/page.tsx → components/pruefplakette.tsx

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (48): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, @fontsource/barlow@^5.3.1, @fontsource/barlow-condensed@^5.3.1, @hookform/resolvers@^7.0.12, lenis@^1.3.30, motion@^15.0.2 (+40 more)

### Community 1 - "app/page.tsx"
Cohesion: 0.11
Nodes (32): Impressum(), metadata, rows, Kontakt(), metadata, Home(), dynamicParams, Props (+24 more)

### Community 2 - "steps"
Cohesion: 0.07
Nodes (29): runs-on, steps, environment, needs, runs-on, steps, NEXT_PUBLIC_BASE_PATH, name (+21 more)

### Community 3 - "layout.tsx"
Cohesion: 0.16
Nodes (10): barlow, barlowCondensed, jsonLd, metadata, RootLayout(), viewport, dynamic, Footer() (+2 more)

### Community 4 - "cn"
Cohesion: 0.14
Nodes (20): NotFound(), ContactForm(), FormValues, schema, EASE, Header(), nav, Logo() (+12 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "sections.tsx"
Cohesion: 0.27
Nodes (9): CableSteps(), cardTheme, StackCard(), StepNode(), map, ServiceIcon(), Service, lucide-react@^1.89.0 (+1 more)

### Community 7 - "redirect.tsx"
Cohesion: 0.39
Nodes (5): metadata, Page(), metadata, Page(), Redirect()

### Community 8 - "circuit-field.tsx"
Cohesion: 0.38
Nodes (6): buildTraces(), CircuitField(), prng(), Trace, TRACES, Traces()

### Community 9 - "Schweifel Elektroservice – Website"
Cohesion: 0.22
Nodes (8): Animationen (Version 2), Aufbau, Befehle, Inhalte ändern, Knowledge Graph (graphify), Schweifel Elektroservice – Website, Verwendete Quellen und Lizenzen, Vor dem Livegang

### Community 10 - "pruefplakette.tsx"
Cohesion: 1.00
Nodes (3): polar(), Pruefplakette(), segmentPath()

### Community 13 - "datenschutzerklaerung/page.tsx"
Cohesion: 0.43
Nodes (5): Datenschutz(), metadata, sections, LegalDocument(), LegalSection

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `app/page.tsx` to `package.json`, `layout.tsx`, `cn`, `sections.tsx`, `redirect.tsx`, `datenschutzerklaerung/page.tsx`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05612244897959184 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `app/page.tsx`, `datenschutzerklaerung/page.tsx`, `sections.tsx`, `Schweifel Elektroservice – Website`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10917874396135266 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `package.json`, `app/page.tsx`, `sections.tsx`, `redirect.tsx`, `circuit-field.tsx`, `pruefplakette.tsx`, `datenschutzerklaerung/page.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.14112903225806453 - nodes in this community are weakly interconnected._