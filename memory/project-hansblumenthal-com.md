---
name: project-hansblumenthal-com
description: Key facts about the hansblumenthal.com Astro project structure and decisions
metadata:
  type: project
---

Static Astro 6 legacy archive site for Hans R. Blumenthal (German-Colombian public intellectual).

**Why:** Low-maintenance, elegant official archive. No DB, no CMS, no SSR.

**Key structural facts:**
- Content config goes at `src/content.config.ts` (NOT `src/content/config.ts` — Astro 6 removed legacy location)
- Collections use new Content Layer API with `glob()` from `astro/loaders`
- Two collections: `articles` (src/content/articles/) and `publications` (src/content/publications/)
- Spanish is default language; German is first-class; English prepared later
- Routes: /es/* and /de/* — root / redirects to /es/ via meta refresh
- `trailingSlash: 'always'` in astro.config.mjs
- All content links externally (rights not cleared for Cambio, FES, Nueva Sociedad)

**How to apply:** When adding content or pages, follow the ES/DE parallel structure. Slug: content_files → `en/de/` prefix. Config file always at `src/content.config.ts`.
