# Graph Report - web  (2026-07-07)

## Corpus Check
- 22 files · ~578,734 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 38 nodes · 18 edges · 2 communities detected
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]

## God Nodes (most connected - your core abstractions)
1. `FeaturedProductCard()` - 2 edges
2. `useMouseParallax()` - 2 edges
3. `useScrollReveal()` - 2 edges
4. `Testimonials()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `FeaturedProductCard()` --calls--> `useMouseParallax()`  [INFERRED]
  src\components\product\FeaturedProductCard.tsx → src\hooks\useMouseParallax.ts
- `Testimonials()` --calls--> `useScrollReveal()`  [INFERRED]
  src\sections\Testimonials.tsx → src\hooks\useScrollReveal.ts

## Communities

### Community 1 - "Community 1"
Cohesion: 0.5
Nodes (2): useMouseParallax(), FeaturedProductCard()

### Community 2 - "Community 2"
Cohesion: 0.5
Nodes (2): useScrollReveal(), Testimonials()

## Knowledge Gaps
- **Thin community `Community 1`** (4 nodes): `useMouseParallax()`, `FeaturedProductCard()`, `FeaturedProductCard.tsx`, `useMouseParallax.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 2`** (4 nodes): `useScrollReveal()`, `Testimonials()`, `useScrollReveal.ts`, `Testimonials.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._