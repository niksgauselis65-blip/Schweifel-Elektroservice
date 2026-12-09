# Graph Report - schweifel-elektroservice  (2026-12-09)

## Corpus Check
- 41 files · ~11,337 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 252 nodes · 515 edges · 13 communities (11 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `30664cb8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- app/page.tsx
- steps
- layout.tsx
- cn
- compilerOptions
- og-image.tsx
- redirect.tsx
- circuit-field.tsx
- Schweifel Elektroservice – Website
- CLAUDE.md
- motion.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 27 edges
2. `next` - 22 edges
3. `Home()` - 16 edges
4. `compilerOptions` - 16 edges
5. `site` - 15 edges
6. `react` - 13 edges
7. `buttonVariants` - 12 edges
8. `lucide-react` - 12 edges
9. `ContactForm()` - 11 edges
10. `PageHero()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Verwendete Quellen und Lizenzen` --references--> `cn()`  [INFERRED]
  README.md → lib/utils.ts
- `ServicePage()` --calls--> `ContactForm()`  [EXTRACTED]
  app/[service]/page.tsx → components/contact-form.tsx
- `ServicePage()` --calls--> `BlurWords()`  [EXTRACTED]
  app/[service]/page.tsx → components/motion.tsx
- `ServicePage()` --calls--> `Rise()`  [EXTRACTED]
  app/[service]/page.tsx → components/motion.tsx
- `Page()` --calls--> `Redirect()`  [EXTRACTED]
  app/anfahrt/page.tsx → components/redirect.tsx

## Import Cycles
- None detected.

## Communities (13 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (52): polar(), Pruefplakette(), segmentPath(), browserslist, dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, @fontsource/barlow@^5.3.1 (+44 more)

### Community 1 - "app/page.tsx"
Cohesion: 0.11
Nodes (29): NotFound(), Home(), dynamicParams, Props, ServicePage(), dynamic, About(), metadata (+21 more)

### Community 2 - "steps"
Cohesion: 0.07
Nodes (30): runs-on, steps, environment, needs, runs-on, steps, NEXT_PUBLIC_BASE_PATH, NEXT_PUBLIC_SITE_URL (+22 more)

### Community 3 - "layout.tsx"
Cohesion: 0.13
Nodes (17): barlow, barlowCondensed, jsonLd, metadata, RootLayout(), viewport, dynamic, Footer() (+9 more)

### Community 4 - "cn"
Cohesion: 0.19
Nodes (13): ContactForm(), FormValues, schema, Faq(), Button(), ButtonProps, Input(), Label() (+5 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "og-image.tsx"
Cohesion: 0.25
Nodes (4): alt, contentType, dynamic, size

### Community 7 - "redirect.tsx"
Cohesion: 0.39
Nodes (5): metadata, Page(), metadata, Page(), Redirect()

### Community 8 - "circuit-field.tsx"
Cohesion: 0.32
Nodes (7): buildTraces(), CircuitField(), prng(), PULSES, Trace, TRACES, Traces()

### Community 9 - "Schweifel Elektroservice – Website"
Cohesion: 0.22
Nodes (8): Animationen (Version 2), Aufbau, Befehle, Inhalte ändern, Knowledge Graph (graphify), Schweifel Elektroservice – Website, Verwendete Quellen und Lizenzen, Vor dem Livegang

### Community 13 - "motion.tsx"
Cohesion: 0.15
Nodes (18): Datenschutz(), metadata, sections, Impressum(), metadata, rows, Kontakt(), metadata (+10 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `layout.tsx` to `package.json`, `app/page.tsx`, `cn`, `og-image.tsx`, `redirect.tsx`, `motion.tsx`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0517120894479385 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `app/page.tsx`, `layout.tsx`, `motion.tsx`, `Schweifel Elektroservice – Website`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11463414634146342 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `package.json`, `app/page.tsx`, `layout.tsx`, `redirect.tsx`, `circuit-field.tsx`, `motion.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._