# vedbirla.github.io

Source for Vedant Birla's personal website, live at <https://vedbirla.github.io>: research, projects, sidequests, blog, CV and tutoring info. Built with [Astro](https://astro.build) as a fully static site.

## Run it locally

Needs Node.js 22.23.4 or newer (see `engines` in `package.json`).

```sh
npm ci            # install exact dependency versions from package-lock.json
npm run dev       # dev server at http://localhost:4321 (drafts are visible here)
npm run build     # production build into ./dist (drafts are left out)
npm run preview   # serve ./dist locally to check the build
npx astro check   # type-check .astro/.ts files
```

## Where things live

| What | Where |
| :--- | :---- |
| Most page text (hero, Now box, about, nav, socials) | `src/data/site.ts` |
| Research and project write-ups | `src/content/research/*.md`, `src/content/projects/*.md` |
| Blog posts | `src/content/blog/*.md` (feed at `/rss.xml`). The Blog tab, page and feed only exist while there is a published post |
| Sidequests | `src/content/sidequests/<name>/index.md` (+ photos next to it). The tab and page only exist while one is not a draft |
| Frontmatter fields for all of the above | `src/content.config.js` |
| Resume PDF, reports/slides/poster, images, PDF.js viewer | `public/files/`, `public/images/`, `public/pdfjs/` (see `REMOVING-DOCUMENTS.md`: delete a file and its link disappears) |
| Look and feel (colors, fonts) | `src/styles/global.css` |

Set `draft: true` in a markdown file's frontmatter to keep it out of the real site while you work on it.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site with the Astro GitHub Action and publishes it to GitHub Pages. The sitemap (`/sitemap-index.xml`) and RSS feed are generated at build time; `site` in `astro.config.mjs` must stay set to the live URL.
