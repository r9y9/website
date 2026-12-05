# LESS IS MORE

Ryuichi Yamamoto’s personal website. Originally based on [Hugo Academic](https://github.com/wowchemy/starter-hugo-academic).

## Local development

Install [Hugo v0.170.1](https://github.com/gohugoio/hugo/releases/tag/v0.170.1). Hugo is the only build tool required.

```sh
./view.sh
hugo --minify --panicOnWarning
```

The preview runs at http://localhost:1313/. The production build writes to `dist/`.

## Editing

- Edit the profile in `content/authors/admin/_index.md`.
- Add articles to `content/post/`, projects to `content/project/`, and talks to `content/event/`. Keep the original date and filename for published articles so that their URLs remain stable.
- Store shared media under `static/` or put page-specific files next to that page’s `index.md`.
- Templates live in `layouts/`. Site styles are in `assets/css/site.css`. Hugo renders LaTeX in Markdown to MathML at build time.

## Publishing

The `public/` submodule points to the existing GitHub Pages repository. Build to `dist/`, then publish its contents to that repository. The build workflow validates changes and leaves publishing manual.
