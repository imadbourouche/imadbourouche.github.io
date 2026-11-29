# imadbourouche.site

Personal site. Every page is rendered to static HTML at build time; no JavaScript is shipped.

## Publishing an article

1. Create `src/content/writing/<slug>.md` (the file name becomes the URL: `/writing/<slug>/`).
2. Start it with:

   ```markdown
   ---
   title: My article title
   date: 2026-12-01
   description: Optional one-line summary (used on the page and for SEO).
   ---
   ```

3. Optional French translation: add `src/content/writing/<slug>.fr.md` with the same front matter (served at `/fr/writing/<slug>/`, linked by the EN/FR switch).
4. Write the article in Markdown. Put images in `public/` and reference them as `/image.webp`.
5. Commit and push to `main`. GitHub Actions builds and deploys to GitHub Pages.

## Commands

- `npm run dev` — local server; refresh to see changes.
- `npm run build` — builds to `dist/` (pages, `404.html`, `rss.xml`, `sitemap.xml`).
- `npm run preview` — serves the built `dist/`.

## Where things are

- `src/site.tsx` — all page templates, English and French text, experience, links, SEO metadata, sitemap, and the RSS feed.
- `src/style.css` — all styles.
- `src/posts.ts` — reads the Markdown files.
- `scripts/prerender.mjs` — writes the static HTML after `vite build`.
