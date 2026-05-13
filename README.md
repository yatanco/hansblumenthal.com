# hansblumenthal.com

Archivo oficial y escritos seleccionados de Hans R. Blumenthal.  
Offizielles Archiv und ausgewählte Schriften von Hans R. Blumenthal.

Static Astro site. No database, no CMS, no server-side rendering.
Content is managed by editing Markdown files in `src/content/`.

---

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:4321. The root `/` redirects to `/es/`.

---

## How to add a new article

1. Create a new file in `src/content/articles/`:

```bash
touch src/content/articles/my-article-slug.md
```

2. Add frontmatter and optional body:

```markdown
---
title: "Title of the article"
date: 2026-06-01
publication: "Cambio"
author_name: "Hans Blumenthal"
language: "es"
external_url: "https://..."
topics: ["Europa", "Geopolítica"]
summary: "Short summary in the article's original language."
type: "article"
rights_status: "Link/excerpt only unless republication rights are confirmed"
featured: false
priority: "high"
---
```

- `language`: `es`, `de`, or `en`
- `external_url`: link to the original publication (most articles)
- `topics`: array of topic strings — use consistent names to link with the Temas/Themen page
- `priority`: `high`, `medium`, or `low`
- Leave the body empty if the article is external-only; add Markdown body only when full text is hosted with confirmed rights

The article will appear automatically on the articles list page, the homepage (if it's among the 3 latest), and matched topic sections.

---

## How to add a new publication

1. Create a file in `src/content/publications/`:

```bash
touch src/content/publications/my-publication-slug.md
```

2. Add frontmatter:

```markdown
---
title: "Publication title"
date: 1999-01-01
publication: "Friedrich-Ebert-Stiftung"
author_name: "Hans R. Blumenthal"
language: "de"
external_url: "https://..."
pdf_url: ""
topics: ["Colombia", "Paz", "Conflicto"]
summary: "Short summary."
type: "report"
rights_status: "Link/excerpt; check permissions before hosting full text"
featured: false
priority: "medium"
notes: "Internal note — not published."
---
```

- `type`: `article`, `report`, `book`, `publication/book`, `interview`, `profile/interview`, `media/video`
- `pdf_url`: optional direct PDF link
- `notes`: internal only — never displayed publicly
- For year-only dates, use `YYYY-01-01` as a placeholder

---

## Content rights policy

This site links to original sources and displays metadata, summaries, and topics.

- **Do not** add full article body text unless republication rights have been confirmed.
- Cambio, Nueva Sociedad, FES, newspapers: link/excerpt only.
- For confirmed rights: add the full text to the Markdown body below the frontmatter.

---

## Deploy to Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare Pages → Create project → Connect to Git → select the repo.
3. Build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
4. Deploy. Cloudflare Pages serves the static output with no adapter needed.

For a custom domain, add it in Pages → Custom domains and update DNS accordingly.

---

## Deploy to GitHub Pages (alternative)

1. In `astro.config.mjs`, set `base` if deploying to a subpath:

```js
export default defineConfig({
  site: 'https://yourusername.github.io',
  base: '/hansblumenthal.com',  // only if deploying to a subpath
  trailingSlash: 'always',
});
```

2. Add a GitHub Actions workflow at `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

3. In GitHub Settings → Pages → Source: select "GitHub Actions".

---

## Project structure

```
src/
  content/
    config.ts          # collection schemas
    articles/          # one .md file per article
    publications/      # one .md file per publication
  components/
    Header.astro
    Footer.astro
    ArticleCard.astro
    PublicationCard.astro
    TopicTag.astro
    LanguageBadge.astro
  layouts/
    BaseLayout.astro
  pages/
    index.astro        # redirects to /es/
    es/                # Spanish pages
    de/                # German pages
  styles/
    global.css
public/
  favicon.ico
  favicon.svg
```
