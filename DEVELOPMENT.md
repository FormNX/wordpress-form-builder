# Development

Developer notes for the FormNX WordPress plugin. For what the plugin does, see [README.md](README.md); for the WordPress.org listing copy, see [`readme.txt`](readme.txt).

## Setup

```bash
npm install
npm run build      # syncs embed scripts from the FormNX app repo + builds the block
npm run start      # watch mode for block development
npm run plugin-zip # builds the distributable formnx.zip (driven by .distignore)
npm run make-pot   # regenerate languages/formnx-form-builder-embed.pot (requires wp-cli)
```

## Embed scripts are synced copies

`assets/js/elementor-preview.js` is the exception: it is written here, not synced. `npm run sync-embed` copies `iframeResizer.js`, `widget.js` and `formnx-popup.js` from the FormNX application repo (path via `FORMNX_REPO_PATH`, default `~/Sites/form-gen-ai`) into `assets/js/`, stamping each file with the source git SHA. They are bundled — never hotlinked — per WordPress.org guideline 8 (no executable code from external servers).

- If the app repo is absent (CI), the sync skips and the committed copies are used.
- Prefer fixing embed behavior child-side (the form page served by the app) — that deploys instantly to every embed everywhere without a plugin release.

## Architecture

All embed markup is produced by one class, `includes/class-formnx-renderer.php`. The Gutenberg block (dynamic, `save() => null`), the `[formnx]` shortcode and the Elementor widget are thin wrappers around it, so markup changes ship via a plugin update with no block deprecations. Callers that must `echo` (Elementor) escape with `wp_kses( ..., Formnx_Renderer::allowed_html() )`, with `Formnx_Renderer::allow_color_scheme()` on the `safe_style_css` filter.

Service hosts are constants overridable in `wp-config.php` for local testing:

```php
define( 'FORMNX_FORM_URL', 'http://fill.form-gen-ai.test' ); // default https://fill.formnx.com
define( 'FORMNX_SITE_URL', 'http://form-gen-ai.test' );      // default https://formnx.com
```

Allowed embed hosts derive from these constants plus the `formnx_allowed_hosts` filter.

## Releases

- `build/` is committed intentionally so releases/SVN deploys need no CI build step.
- Pushing a `v*` tag triggers `.github/workflows/release.yml`, which builds and attaches `formnx.zip` to a GitHub Release.
- `wp-assets/` holds the WordPress.org listing assets (icon, banners, screenshots) destined for the SVN `/assets` directory; it is excluded from the plugin zip.

## Pre-release checklist

1. Bump the version in `formnx-form-builder-embed.php` (header + `FORMNX_VERSION`), `readme.txt` (Stable tag + changelog), `src/block/block.json`, `package.json`, `package-lock.json`. Then run `npm run make-pot`.
2. `npm run build` (re-syncs embed scripts + rebuilds the block).
3. Plugin Check (PCP) on a pristine install of the built zip — zero errors expected. The dev checkout always shows `hidden_files` / `application_detected` notices for repo tooling; those files are excluded from the zip.
4. Add the block in the editor on the oldest supported WordPress (`Requires at least` in `readme.txt`) as well as the newest. `build/block/index.asset.php` must not list `react-jsx-runtime`, which older versions do not have.
5. Tag `vX.Y.Z` and push the tag.
