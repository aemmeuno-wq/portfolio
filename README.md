# portfolio
Repository for my portfolio and projects.

## Structure

- `site/` — publishable version of the portfolio (static site, no build step). `index.html` is the English home page; the interactive prototypes (`Proto*.dc.html`) open from the home page and also work as standalone pages.
- `portfolio-eng/` — original Claude Design canvas sources (`.dc.html` + `canvas.json`).
- `onetest-components/` — OneTest React components on `@carbon/react`, with a Carbon-themed Storybook: `npm install && npm run storybook`.
- `netlify.toml` — tells Netlify to publish the `site/` folder.

`site/support.js` is the runtime that renders the `.dc.html` pages (includes React, MIT licence).

## Local preview

```
cd site && python3 -m http.server 8000
```
then open http://localhost:8000
