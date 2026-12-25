# Mohamed Gaber Ismail: portfolio

Angular 22 + TypeScript, prerendered to static HTML.

## Run

Needs Node.js 22.22.3+, 24.15+ or 26+.

    npm install
    npm start          # http://localhost:4200
    npm run build      # output: dist/portfolio/browser

## Before you publish

Everything editable is in `src/app/portfolio.data.ts`.

| Field | What to add |
|---|---|
| `email` | Your address. The contact form then opens the visitor's email app. |
| `formEndpoint` | Optional. A form service URL (e.g. Formspree) so messages send from the page. |
| `github`, `linkedin` | Profile URLs |
| `cvUrl` | Copy your PDF into `public/`, then set the file name |
| `PROJECTS[].github`, `.demo` | Repository and live demo URLs |
| `availability` | Change the label, or set `show: false` |

Also check the wording of the About text (`src/app/sections/about.ts`), `PRINCIPLES`
and the project descriptions, so they say what you would say.

Page title, description and structured data are in `src/index.html`.
Once you have a domain, add `<link rel="canonical">`, `og:url` and an `og:image` there.

## Deploy

Upload `dist/portfolio/browser` to any static host (Netlify, Vercel, Cloudflare Pages).
For GitHub Pages under a repository path: `npm run build -- --base-href /repo-name/`
