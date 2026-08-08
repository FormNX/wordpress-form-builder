/* synced from form-gen-ai (resources/js/widget.js) @ de7a0328 — do not edit here; run npm run sync-embed */
(function() {
    /*
     * Selector for the FormNX form iframes on the embedding page.
     *
     * We match on three signals so that current, legacy and lazy-loaded embeds
     * are all picked up:
     *   1. id^="formnx-"           current embeds (since May 2025) use a
     *                              formnx-* iframe id.
     *   2. src*="iframe=true"      every FormNX embed (old and new) loads its
     *                              iframe with the ?iframe=true flag. Legacy
     *                              embeds (before May 2025) used an id like
     *                              "if{slug}", which the id-only selector missed,
     *                              leaving them stuck at the default height
     *                              because iframe-resizer was never applied.
     *   3. data-src*="iframe=true" lazy-load plugins (WP Smush, WP Rocket,
     *                              LiteSpeed) move the real form URL into
     *                              data-src and leave a placeholder in src, so
     *                              the src flag alone misses those frames.
     * All three signals are FormNX-specific, so this stays scoped to our own
     * frames and never touches unrelated third-party iframes on the host page.
     */
    var FORMNX_FRAME_SELECTOR = 'iframe[id^="formnx-"], iframe[src*="iframe=true"], iframe[data-src*="iframe=true"]';

    /*
     * Is this message from one of the FormNX form iframes on the page?
     *
     * We identify the frame by its window (event.source, stamped by the browser
     * and not forgeable by the sender) rather than by parsing its src. A src
     * derived origin breaks on pages that lazy-load iframes: the real URL sits in
     * data-src while src holds a placeholder, so the origin resolves to "null",
     * every message from the form is rejected and the post-submit redirect
     * silently never happens.
     *
     * Matching on the window keeps the anti-spoofing guarantee. Any other script
     * or third-party iframe on the host page has a different source window, so it
     * cannot fake a navigate message and redirect the top window.
     *
     * This is also domain agnostic: it works for forms served from custom
     * domains, with no allowlist to maintain.
     */
    function isFormnxFrame(source) {
        if (!source) return false;

        var frames = document.querySelectorAll(FORMNX_FRAME_SELECTOR);
        for (var i = 0; i < frames.length; i++) {
            if (frames[i].contentWindow === source) return true;
        }
        return false;
    }

    function initWidget() {
        /*
         * iframe-resizer v5: iframeResize(options, target). The target is
         * required in v5 (v4 defaulted to all iframes). We scope it to the
         * FormNX iframes so we never try to resize unrelated third-party ones.
         * Tagged-element sizing is driven automatically by the `data-iframe-size`
         * attribute on the form card (v5 child), so heightCalculationMethod is
         * left at its "auto" default — the v4 'taggedElement' value is gone.
         */
        /*
         * No waitForLoad: with it, the parent defers init until the iframe's
         * `load` event — but when this script runs deferred (or is injected
         * late by the host page), the iframe has often ALREADY loaded, the
         * event never re-fires, and the form stays stuck at the 150px default.
         * Without it the parent inits immediately on bind, and if the child
         * has not loaded yet it announces itself on load — so both orderings
         * resize correctly.
         */
        iframeResize({
            log: false,
            checkOrigin: false,
            license: 'GPLv3',
        }, FORMNX_FRAME_SELECTOR);

        // Listen for messages from the embedded form.
        window.addEventListener('message', function(event) {
            // Only trust messages that came from one of our own form iframes.
            if (!event.data || !event.data.formnx_message) return;
            if (!isFormnxFrame(event.source)) return;

            // Post-submit redirect set by the form owner.
            if (event.data.action === 'navigate') {
                window.top.location.href = event.data.url;
            }

            // Scroll the embedding page to the form / top.
            if (event.data.action === 'scrollToTop') {
                var iframe = document.querySelector('#' + event.data.elId);
                if (iframe) {
                    if (event.data.is_middle_position) {
                        var iframeHeight = iframe.getBoundingClientRect().height;
                        var halfIframeHeight = iframeHeight / 2;
                        var iframeTopOffset = iframe.offsetTop;

                        window.scrollTo({
                            top: (halfIframeHeight + iframeTopOffset) - 350,
                            left: 0,
                            behavior: 'smooth'
                        });
                    } else {
                        iframe.scrollIntoView({ behavior: "smooth" });
                    }
                } else {
                    window.scrollTo({
                        top: 0,
                        left: 0,
                        behavior: 'smooth'
                    });
                }
            }
        });
    }

    /*
     * Wait for the iframe-resizer parent script to load (it sets the global
     * `iframeResize`), then initialise. Give up after ~5s instead of polling
     * forever if the resizer script failed to load.
     */
    var attempts = 0;
    function checkIframeResizer() {
        if (typeof iframeResize !== 'undefined') {
            initWidget();
        } else if (attempts++ < 100) {
            setTimeout(checkIframeResizer, 50);
        }
    }

    checkIframeResizer();
})();
