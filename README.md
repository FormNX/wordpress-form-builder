# FormNX – Embed Forms, Surveys & Quizzes in WordPress

![FormNX for WordPress](wp-assets/banner-1544x500.png)

Embed your [FormNX](https://formnx.com) forms, surveys, quizzes and order forms in WordPress in seconds — no HTML snippets to paste. Works with the block editor, the Classic Editor, Elementor, and every page builder that supports shortcodes.

## FormNX features at a glance

FormNX is a full no-code form builder — this plugin brings everything it can do onto your WordPress site.

- **40 field types & layout blocks** — short & long text, email, phone, website, full name, address, dropdown, radio, checkbox, toggle, star rating, NPS / scale rating, range slider, input table (matrix), date & time, color picker, file & image upload, e-signature, camera photo capture, voice recorder, calculation fields, terms & GDPR consent, headings, rich text, HTML, image, YouTube, iframe, PDF embed, countdown, page break, and more.
- **One-page & multi-page forms** — split long forms with page breaks, add an optional progress bar, and design welcome and thank-you pages (message or redirect, with QR code / barcode of the submission reference number).
- **Conditional logic** — show or hide fields and blocks based on previous answers.
- **Spam protection, built in** — Google reCAPTCHA with one-click enable (no API keys to configure), an always-on invisible honeypot, disposable-email blocking, duplicate submission check (by IP or by any field), and email OTP verification.
- **Never lose a response** — partial submission capture records what respondents typed even if they abandon the form, and Save as Draft lets them resume later via an emailed link.
- **Quizzes & timed forms** — quiz mode with per-question points, automatic scoring, immediate or manual grade release, question randomization and random subsets — plus a form timer.
- **42 languages** — including RTL support for Arabic, Hebrew and Farsi.
- **Payments & calculations** — collect payments via Stripe, PayPal or Razorpay; compute totals with calculation fields.
- **Scheduling & access control** — open/close dates with timezone, response limits, password-protected forms.
- **PDF builder** — turn submissions into designed PDFs and attach them to notification emails.
- **Notifications** — admin emails with CC/BCC, dynamic field tags and PDF attachments, plus an autoresponder to the respondent.
- **Integrations** — Google Sheets, Mailchimp, Slack, Discord, webhooks, Zapier and Make.
- **And more** — 1,000+ templates, AI form generation from a prompt, white-label branding removal, custom CSS/JS.

## Ways to embed

- **Gutenberg block** — search for "FormNX", paste your form link, and see a live preview right in the editor. Toolbar *Change URL* button, wide/full alignment.
- **Shortcode** — `[formnx url="https://fill.formnx.com/f/your-form"]` works in the Classic Editor and in any builder with a shortcode/text element (Divi, WPBakery, Beaver Builder…).
- **Elementor widget** — a native "FormNX Form" widget with the same inline/popup and height controls.

## Inline embeds

- **Auto-height (default)** — the embed continuously resizes to the form's content, so there are never scrollbars or cut-off fields, even when conditional logic shows and hides questions mid-fill.
- **Fixed height** — set an exact pixel height; this mode loads zero JavaScript.

## Popup embeds

Open the form in a centered modal instead of inline. Triggers can be combined:

- **Button** — a customizable button your visitors click
- **Time delay** — opens automatically N seconds after page load
- **Scroll depth** — opens at a percentage of the page scrolled
- **Exit intent** — opens when the cursor moves to leave the page

Extras: near-fullscreen mode, optional hidden close button, Esc / overlay-click to dismiss, page scroll locked while open. Automatic triggers fire at most once per page view.

![Popup embed](wp-assets/screenshot-3.png)

## Shortcode reference

```text
[formnx url="…"]                                            inline, auto-height
[formnx url="…" height="900"]                               inline, fixed 900px
[formnx url="…" type="popup" text="Contact us"]             popup button
[formnx url="…" type="popup" trigger="button,exit"
        delay="4" scroll="60" fullscreen="true" close="false"]
```

## More reasons you'll like it

- Post-submit redirects set up in FormNX work correctly from inside the embed.
- Plays nicely with lazy-loading and caching plugins (Smush, LiteSpeed, WP Rocket).
- Loads its scripts only on pages that actually contain a form.
- The plugin itself tracks nothing and stores nothing about your visitors — submissions go straight to your FormNX account.

## Installation

1. Install the plugin (WordPress.org listing coming soon — or grab `formnx.zip` from the [latest release](../../releases/latest) and upload it via Plugins → Add New → Upload).
2. In FormNX, open your form's **Publish** tab and copy the form **Link**.
3. Add the **FormNX Form** block (or the shortcode / Elementor widget) to any page and paste the link.

You need a FormNX account to create forms — the [free plan](https://formnx.com) is enough to get started.

## FAQ

**My embedded form shows "Not Found" (404).** If the form uses FormNX's *Authorized URLs* setting, add your WordPress site's domain to the form's authorized list (Form Settings → More Settings in FormNX).

**Are submissions stored in WordPress?** No — they go straight to your FormNX account, where you can view, export, and integrate them.

## Contributing & development

Build setup, architecture notes and the release process live in [DEVELOPMENT.md](DEVELOPMENT.md). Issues and PRs welcome.

## License

[GPLv3](LICENSE)
