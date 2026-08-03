# FormNX – Embed Forms, Surveys & Quizzes (WordPress plugin)

Embed [FormNX](https://formnx.com) forms, surveys and quizzes in WordPress via a Gutenberg block, `[formnx]` shortcode, or Elementor widget — inline with auto-height, or as a popup (button / delay / scroll / exit-intent triggers).

Full feature list, FAQ and the WordPress.org listing copy live in [`readme.txt`](readme.txt).

## Development

```bash
npm install
npm run build      # syncs embed scripts from the FormNX app repo + builds the block
npm run start      # watch mode for block development
npm run plugin-zip # distributable zip
```

- `npm run sync-embed` copies `iframeResizer.js`, `widget.js` and `formnx-popup.js` from the FormNX application repo (path via `FORMNX_REPO_PATH`, default `~/Sites/form-gen-ai`) into `assets/js/`. They are bundled — never hotlinked — per WordPress.org guideline 8. Prefer fixing embed behavior child-side (the form page) so all embeds benefit without a plugin release.
- `build/` is committed intentionally so releases/SVN deploys need no CI build step.
- Local testing: override the service hosts in `wp-config.php`, e.g. `define( 'FORMNX_FORM_URL', 'http://fill.form-gen-ai.test' );`

## Architecture (short version)

All embed markup is produced by one PHP class, `includes/class-formnx-renderer.php`; the block (dynamic, `save() => null`), shortcode and Elementor widget are thin wrappers around it, so markup changes ship via a plugin update with no block deprecations.

## License

GPLv3 — see `readme.txt` (bundled iframe-resizer v5 is GPLv3).
