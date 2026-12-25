# Mohamed Gaber Ismail: portfolio

Angular 22 + TypeScript, prerendered to static HTML.

## Run

Needs Node.js 22.22.3+, 24.15+ or 26+.

    npm install
    npm start          # http://localhost:4200
    npm run build      # output: dist/portfolio/browser

## Content

Everything editable is in `src/app/portfolio.data.ts`.

| Field | Notes |
|---|---|
| `photo` | Portrait in the hero. The file is `public/mohamed-gaber.jpg`. |
| `github`, `linkedin` | Profile URLs, used in the hero, contact and footer. |
| `email` | Empty. While it is empty the contact section leaves the email row out. |
| `cvUrl` | Empty. While it is empty the Download CV button is not rendered. |
| `PROJECTS` | One entry per card: `github`, and `demo` only when there is a live URL. `demoLabel` names the button ("Live site", "Live API"). |
| `availability` | Change the label, or set `show: false`. |

Every link on the page points at a real URL: an empty `github`, `demo` or `cvUrl` removes
its button instead of leaving a placeholder behind.

Page title, description and structured data are in `src/index.html`.
Once there is a domain, add `<link rel="canonical">`, `og:url` and an `og:image` there.

## Deploy

Upload `dist/portfolio/browser` to any static host (Netlify, Vercel, Cloudflare Pages).
For GitHub Pages under a repository path: `npm run build -- --base-href /repo-name/`
