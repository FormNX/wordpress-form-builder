=== FormNX – Embed Forms, Surveys & Quizzes ===
Contributors: formnx
Tags: forms, form builder, contact form, surveys, elementor
Requires at least: 6.2
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.0
License: GPLv3
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Embed your FormNX forms, surveys and quizzes in WordPress — Gutenberg block, shortcode or Elementor widget. Inline with auto-height, or as a popup.

== Description ==

[FormNX](https://formnx.com) is a no-code form builder for forms, surveys, quizzes and order forms. This plugin lets you put any FormNX form on your WordPress site in seconds — no HTML snippets to paste.

= FormNX features at a glance =

FormNX is a full no-code form builder — this plugin brings everything it can do onto your WordPress site. Some features, such as removing FormNX branding, need a [paid plan](https://formnx.com/price).

* **35+ field types** — short & long text, email, phone, website, full name, address, dropdown, radio, checkbox, toggle, star rating, NPS / scale rating, range slider, input table (matrix), date & time, color picker, file & image upload, e-signature, camera photo capture, voice recorder, calculation fields, terms & GDPR consent, headings, rich text, HTML, image, YouTube, iframe, PDF embed, countdown, page break, and more.
* **One-page & multi-page forms** — page breaks, optional progress bar, welcome and thank-you pages (message or redirect, with QR code / barcode of the submission reference number).
* **Conditional logic** — show or hide fields and blocks based on previous answers.
* **Spam protection, built in** — Google reCAPTCHA with one-click enable (no API keys to configure), an always-on invisible honeypot, disposable-email blocking, duplicate submission check (by IP or by any field), and email OTP verification.
* **Never lose a response** — partial submission capture records what respondents typed even if they abandon the form, and Save as Draft lets them resume later via an emailed link.
* **Quizzes & timed forms** — quiz mode with per-question points, automatic scoring, immediate or manual grade release, question randomization and random subsets — plus a form timer.
* **42 languages** — including RTL support for Arabic, Hebrew and Farsi.
* **Payments & calculations** — collect payments via Stripe, PayPal or Razorpay; compute totals with calculation fields.
* **Scheduling & access control** — open/close dates with timezone, response limits, password-protected forms.
* **PDF builder** — turn submissions into designed PDFs and attach them to notification emails.
* **Notifications** — admin emails with CC/BCC, dynamic field tags and PDF attachments, plus an autoresponder to the respondent.
* **Integrations** — Google Sheets, Mailchimp, Slack, Discord, webhooks, Zapier and Make.
* **And more** — 1,000+ templates, AI form generation from a prompt, white-label branding removal, custom CSS/JS.

**Ways to embed**

* **Gutenberg block** — search for "FormNX", paste your form link, and see a live preview right in the editor. The block toolbar has a *Change URL* button to swap forms, and the block supports wide/full alignment.
* **Shortcode** — `[formnx url="https://fill.formnx.com/f/your-form"]` works in the Classic Editor and in any page builder with a shortcode or text element (Divi, WPBakery, Beaver Builder…).
* **Elementor widget** — a native "FormNX Form" widget when Elementor is active, with the same options as the block.

**Inline embeds**

* **Auto-height (default)** — the embed continuously resizes itself to the form's content, so there are never scrollbars or cut-off fields, even when conditional logic shows and hides questions mid-fill.
* **Fixed height** — set an exact pixel height instead; this mode loads zero JavaScript.
* **Transparent background** — drop the form's own background so your page shows behind it.
* **Hide form title** — hide the form's logo, title and description when your page already has a heading. Works with forms on FormNX's new look.

**Popup embeds**

Open the form in a centered modal instead of inline. Triggers can be combined:

* **Button** — a customizable button (your own text) that visitors click.
* **Time delay** — opens automatically N seconds after the page loads.
* **Scroll depth** — opens when the visitor has scrolled a percentage of the page.
* **Exit intent** — opens when the cursor moves to leave the page.

Extras: near-fullscreen mode, optional hidden close button, Esc / overlay-click to dismiss, page scroll locked while open. Automatic triggers fire at most once per page view.

**Shortcode reference**

* `[formnx url="…"]` — inline, auto-height
* `[formnx url="…" height="900"]` — inline, fixed 900px
* `[formnx url="…" transparent="true" hide_title="true"]` — inline, transparent background, no form title
* `[formnx url="…" type="popup" text="Contact us"]` — popup button
* `[formnx url="…" type="popup" trigger="button,exit" delay="4" scroll="60" fullscreen="true" close="false"]` — combined triggers with all options

**More reasons you'll like it**

* Post-submit redirects set up in FormNX work correctly from inside the embed.
* Plays nicely with lazy-loading and caching plugins (Smush, LiteSpeed, WP Rocket).
* Loads its scripts only on pages that actually contain a form.
* The plugin adds no analytics or tracking of its own. It only passes campaign tags (UTM, gclid and similar) from the page address to your form, so you can see where a submission came from.

You need a FormNX account to create forms — the [free plan](https://formnx.com) is enough to get started.

== Source Code & Build Tools ==

The complete, human-readable source code of this plugin is publicly available at:
https://github.com/FormNX/wordpress-form-builder

* `build/block/index.js` (the compiled Gutenberg editor script) is built from the uncompiled source in the repository's `src/block/` directory (`edit.js`, `index.js`, `block.json`, `editor.scss`) using the standard **@wordpress/scripts** (webpack) toolchain. To rebuild: `npm install && npm run build`. Full build documentation lives in the repository's `DEVELOPMENT.md`.
* `assets/js/formnx-widget.js`, `assets/js/formnx-popup.js` and `assets/js/elementor-preview.js` are first-party, unminified, human-readable scripts (also in the repository).
* **Bundled third-party library:** `assets/js/iframe-resizer.parent.js` is iframe-resizer v5.5.9 (parent-window script) by David J. Bradshaw, licensed GPLv3 — source repository: https://github.com/davidjbradshaw/iframe-resizer

== External Services ==

This plugin embeds forms hosted by the FormNX service.

* When a page containing an embed is viewed, the visitor's browser loads the form in an iframe from formnx.com / fill.formnx.com. As with any embedded content, FormNX receives the standard browser request data (IP address, user agent, and the embedding page's address as referrer).
* If the embedding page's address contains campaign or ad-click parameters (utm_*, gclid, fbclid and similar), they are passed to the form and saved with the submission. No other parameters are sent.
* When a visitor submits an embedded form, the submission is sent to and stored by FormNX — not in your WordPress database.
* The plugin itself sends no data to FormNX from your server and stores nothing about your visitors.

The form service is provided by FormNX (https://formnx.com). [Terms of Service](https://formnx.com/terms) · [Privacy Policy](https://formnx.com/privacy)

== Installation ==

1. Install and activate the plugin.
2. In FormNX, open your form's **Share** tab and copy the form link.
3. Add the **FormNX Form** block (or the shortcode / Elementor widget) to a page and paste the link.

== Frequently Asked Questions ==

= Do I need a FormNX account? =

Yes — forms are created at [formnx.com](https://formnx.com). The free plan is enough to create and embed forms.

= My embedded form shows "Not Found" (404) =

If the form uses FormNX's **Allowed websites** setting, add your WordPress site's domain to its list (in FormNX: Settings → General → Security & access).

= Are submissions stored in WordPress? =

No. Submissions go straight to your FormNX account, where you can view, export, and integrate them.

= Can I open the form as a popup? =

Yes — set the block's embed type to **Popup**. It can open from a button click, automatically after a delay, at a scroll depth, or on exit intent.

= Does it work with Elementor / Divi / WPBakery? =

Elementor gets a native widget. Every other builder works through the `[formnx]` shortcode.

== Screenshots ==

1. FormNX Form block with live preview and embed options in the editor
2. Inline embed on the front end
3. Popup embed opened from a button
4. Popup trigger options in the block sidebar
5. FormNX Form widget in Elementor

== Changelog ==

= 1.1.0 =
* New: **Transparent background** and **Hide form title** options for inline forms, in the block, the shortcode and the Elementor widget.
* New: the Elementor widget can open a popup after a delay, on scroll or on exit intent, and can hide the close button.
* Fixed: the block was missing from the editor on WordPress 6.2 to 6.5.
* Fixed: auto-height forms were cut off in the Elementor editor.
* Fixed: the "invalid form URL" message for editors is now styled on inline forms.

= 1.0.1 =
* Popups now fit the height and background colour of the form, and fill the screen on phones.
* Campaign and ad-click parameters (UTM tags, gclid, fbclid and similar) on your page are now saved with the submission.
* Changing page in a multi-page form keeps the form in view below a sticky site header.
* A fixed-height form keeps its height when an auto-height form is on the same page.
* The popup button now follows your theme's button style. **Existing popup buttons may change colour after this update.** To keep your own colour, style `.formnx-popup-button` in your theme's CSS.
* Fixed: popup settings and the editor preview now work with form links that contain a # part.
* New FormNX icon for the block.
* Tested with WordPress 7.2.

= 1.0.0 =
* Initial release: Gutenberg block, [formnx] shortcode, Elementor widget, inline auto-height / fixed-height embeds, popup with button, delay, scroll and exit-intent triggers.

== Upgrade Notice ==

= 1.1.0 =
Transparent background and hide-title options, plus delay, scroll and exit-intent popups in Elementor.

= 1.0.1 =
Better popups on phones, campaign tracking for embedded forms, and WordPress 7.2 support. Popup buttons now follow your theme's button style, so their colour may change.

= 1.0.0 =
Initial release.
