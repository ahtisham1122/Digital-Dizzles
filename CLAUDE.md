# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static portfolio site for Sayed Hamza (video editor / motion designer). Plain HTML/CSS/JS — no runtime dependencies, no bundler, no framework. Deployed to Netlify.

## Commands

- `node build.js` — stitches `partials/navbar.html` and `partials/footer.html` into every top-level `*.html` page, in place. Run this after editing either partial.
- No test suite, linter, or build step beyond the above. There is no dev server config; open HTML files directly or use a static file server (e.g. the VS Code Live Server extension — `.vscode/settings.json` sets its port to 5501).

## Architecture

**Partial-stitching, not templating.** `partials/navbar.html` and `partials/footer.html` are the source of truth for nav/footer markup. Each page embeds them between `<!-- include:navbar --> ... <!-- /include:navbar -->` and `<!-- include:footer --> ... <!-- /include:footer -->` marker comments. `build.js` reads the partials and replaces the marker contents in every page. Pages remain valid, self-contained static HTML either way — the script only keeps the duplicated copies in sync. **Never hand-edit the nav or footer markup inside a page** — edit the partial and re-run `node build.js`, or the copies will drift.

Not every page has both markers (e.g. `game.html` has no footer markers) — `build.js` leaves a page's content alone for whichever partial it doesn't include.

`portfolio-loader.html` and `partials/hamzaedit-footer.html` are standalone, self-contained HTML documents (their own inline `<style>`, not wired into the include system) — don't assume they follow the partial-stitching convention.

**CSS/JS mirror the same split, one file per concern:**
- `css/global/` + `js/global/` — cross-page concerns: `variables.css` (design tokens: colors, fonts, the `--accent` custom property), `base.css`, `typography.css`, `navbar.css`/`nav.js`, `footer.css`/`footer.js`, `cursor.css`/`cursor.js`, `email-decode.js` (scramble-decode animation for any `.sh-email-cta` element — targets a class, not an id, since the footer partial can appear on any page).
- `css/pages/` + `js/pages/` — one file pair per page (e.g. `home.css`/`home.js`, `about.css`/`about.js`).
- `css/components/` — shared components used across multiple pages (e.g. `page-header.css`).

Pages load global CSS/JS first, then page-specific files. Scripts are loaded with `defer` at the end of `<body>`, in the order: `cursor.js`, `email-decode.js`, `nav.js`, `footer.js`, then page-specific scripts.

Design tokens live in `css/global/variables.css` as CSS custom properties (`--sh-orange`, `--sh-ink`, `--sh-bone`, `--sh-display`, `--sh-body`, `--sh-mono`, `--accent`) — prefer these over hardcoded colors/fonts in page CSS.

## Netlify

`netlify.toml` disables Netlify's legacy post-processing/asset-optimization step (`skip_processing = true`). It was minifying JS and corrupting string literals containing apostrophes (e.g. in `js/global/nav.js`). Since there's no build step to begin with, nothing needs bundling or minifying — don't re-enable this.
