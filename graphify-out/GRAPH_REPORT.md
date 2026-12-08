# Graph Report - schweifel-elektroservice  (2026-12-08)

## Corpus Check
- 39 files · ~9,332 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 232 nodes · 473 edges · 13 communities (11 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bad544dc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- app/page.tsx
- steps
- next
- cn
- compilerOptions
- sections.tsx
- redirect.tsx
- circuit-field.tsx
- Schweifel Elektroservice – Website
- pruefplakette.tsx
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `cn()` - 25 edges
2. `next` - 20 edges
3. `Home()` - 16 edges
4. `compilerOptions` - 16 edges
5. `site` - 14 edges
6. `buttonVariants` - 12 edges
7. `react` - 12 edges
8. `PageHero()` - 11 edges
9. `ContactForm()` - 11 edges
10. `lucide-react` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Verwendete Quellen und Lizenzen` --references--> `cn()`  [INFERRED]
  README.md → lib/utils.ts
- `Datenschutz()` --calls--> `PageHero()`  [EXTRACTED]
  app/datenschutzerklaerung/page.tsx → components/page-hero.tsx
- `Impressum()` --calls--> `PageHero()`  [EXTRACTED]
  app/impressum/page.tsx → components/page-hero.tsx
- `Kontakt()` --calls--> `PageHero()`  [EXTRACTED]
  app/kontakt/page.tsx → components/page-hero.tsx
- `Home()` --calls--> `CircuitField()`  [EXTRACTED]
  app/page.tsx → components/circuit-field.tsx

## Import Cycles
- None detected.

## Communities (13 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (48): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, @fontsource/barlow@^5.3.1, @fontsource/barlow-condensed@^5.3.1, @hookform/resolvers@^7.0.12, lenis@^1.3.30, motion@^15.0.2 (+40 more)

### Community 1 - "app/page.tsx"
Cohesion: 0.15
Nodes (20): Datenschutz(), metadata, Impressum(), metadata, Home(), dynamicParams, Props, ServicePage() (+12 more)

### Community 2 - "steps"
Cohesion: 0.07
Nodes (29): runs-on, steps, environment, needs, runs-on, steps, NEXT_PUBLIC_BASE_PATH, name (+21 more)

### Community 3 - "next"
Cohesion: 0.12
Nodes (17): barlow, barlowCondensed, jsonLd, metadata, RootLayout(), viewport, dynamic, dynamic (+9 more)

### Community 4 - "cn"
Cohesion: 0.15
Nodes (17): Kontakt(), metadata, NotFound(), ContactForm(), FormValues, schema, Faq(), Button() (+9 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "sections.tsx"
Cohesion: 0.19
Nodes (16): CableSteps(), cardTheme, ScrollMarquee(), ServiceStack(), StackCard(), StepNode(), map, ServiceIcon() (+8 more)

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

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `app/page.tsx`, `cn`, `sections.tsx`, `redirect.tsx`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05612244897959184 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `app/page.tsx`, `next`, `sections.tsx`, `Schweifel Elektroservice – Website`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1477832512315271 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `package.json`, `app/page.tsx`, `next`, `sections.tsx`, `redirect.tsx`, `circuit-field.tsx`, `pruefplakette.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._