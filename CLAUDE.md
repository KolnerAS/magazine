# Magazine — CLAUDE.md

## Overview

Static magazine site built with **Astro** and **Markdown**. Content is file-based; no database or CMS backend. Templates define content types and their allowed categories.

## Commands

```bash
npm run dev      # dev server at http://localhost:4321
npm run build    # production build to dist/
npm run preview  # preview the production build locally
```

## Project Structure

```
src/
├── config/
│   ├── site.ts          # Site name and tagline
│   └── templates.ts     # Template definitions and their categories
├── content/
│   ├── config.ts        # Zod schema for article frontmatter
│   └── articles/        # One .md file per article
├── components/
│   ├── Header.astro     # Sticky header with category nav
│   └── ArticleCard.astro
├── layouts/
│   ├── BaseLayout.astro    # HTML shell, imports Header
│   └── ArticleLayout.astro # Article page: heading, ingress, image, richtext
└── pages/
    ├── index.astro             # Front page (hero + article grid)
    ├── [category].astro        # One page per category
    └── articles/[slug].astro   # Individual article
```

## Template System

Templates are defined in `src/config/templates.ts`. Each template has:
- A display label
- An accent color (used for category badges, ingress border, links)
- A list of categories articles in that template can use

### Adding a new template

1. Add an entry to the `templates` object in `src/config/templates.ts`:
   ```ts
   opinion: {
     label: 'Opinion',
     accentColor: '#7b2d8b',
     categories: ['Editorial', 'Letters', 'Response'],
   },
   ```
2. Add the new key to the `z.enum` in `src/content/config.ts`:
   ```ts
   template: z.enum(['news', 'feature', 'review', 'opinion']),
   ```

That's all. Category pages and nav are generated automatically.

### Modifying categories

Edit the `categories` array for any template in `src/config/templates.ts`. Pages for all categories are statically generated at build time — categories with no articles will show an empty state.

## Article Frontmatter

All fields except the body are defined in frontmatter. The markdown body is the richtext content.

```md
---
title: "Article Headline"          # heading
ingress: "Short intro paragraph"   # shown in cards and at top of article
image: "/images/photo.jpg"         # optional hero image (URL or path under /public)
imageAlt: "Description of image"   # alt text for accessibility
category: "Technology"             # must match a category in its template
template: "news"                   # news | feature | review (or any added template)
pubDate: 2026-03-10                # ISO date
author: "Jane Doe"                 # optional
featured: true                     # optional — pins as front-page hero (one at a time)
---

Full article body in Markdown...
```

## Adding an Article

Create a new `.md` file in `src/content/articles/`. The filename becomes the URL slug:
- `src/content/articles/my-article.md` → `/articles/my-article`

## Images

Place images in `public/images/` and reference them as `/images/filename.jpg` in frontmatter. External URLs also work.

## Styling Conventions

- CSS is scoped per component using Astro `<style>` blocks.
- Global reset and CSS custom properties live in `BaseLayout.astro` under `<style is:global>`.
- Template accent color is passed via the `--accent` CSS custom property at the article/card level.
- Typography: `--font-serif` (Playfair Display) for headings, `--font-sans` (Inter) for body.
- Do not introduce a CSS framework — keep styles in component `<style>` blocks.

## Key Custom Properties

| Property | Value | Usage |
|---|---|---|
| `--font-serif` | Playfair Display | Headings, titles |
| `--font-sans` | Inter | Body text, UI |
| `--color-bg` | `#f7f6f3` | Page background |
| `--color-text` | `#1a1a1a` | Default text |
| `--color-muted` | `#5c5c5c` | Secondary text |
| `--color-border` | `#e0ddd8` | Dividers |
| `--max-width` | `1200px` | Content container |
| `--accent` | Per template | Category labels, ingress border, links |
