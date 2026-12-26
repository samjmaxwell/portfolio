# Portfolio Website

Personal portfolio website built with HTML, CSS, and JavaScript and published with GitHub Pages.

## Purpose

Present selected projects, professional experience, and contact links in a responsive, easy-to-navigate site.

## Technology

- HTML
- CSS
- JavaScript
- GitHub Pages

## Project structure

```text
.
├── assets/
├── css/
├── js/
├── index.html
├── style.css
└── README.md
```

The page is served from `index.html`. Shared assets and page behaviors live in `assets/`, `css/`, and `js/`. The root `style.css` is retained as part of the current site; check its references before consolidating stylesheets.

## Run locally

Clone the repository and open `index.html` in a browser. For a local HTTP server, run:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deployment

The published site is <https://samjmaxwell.github.io/portfolio/>. GitHub Pages serves the default branch; changes merged there are published by GitHub Pages.

## Development notes

- Keep markup semantic and accessible.
- Keep styles and scripts in their existing directories unless there is a clear reason to reorganize.
- Check internal links, responsive layouts, and browser console output before publishing.
- Do not commit credentials, personal contact data beyond what is intentionally public, or third-party assets without appropriate rights.
