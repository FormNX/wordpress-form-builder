/* synced from form-gen-ai (resources/js/widget.js) @ a6af318f — do not edit here; run npm run sync-embed */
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
     * Frames that iframe-resizer should auto-size. The embed option "Dynamic
     * height" is carried in the iframe src (or data-src for lazy-load plugins):
     * fnxDynamicHeight=0 means the frame keeps its fixed height attribute and the
     * form scrolls inside it, so the host page doesn't move when a multi-page
     * form's pages differ in height. Only an explicit 0 opts out, so embeds made
     * before this option existed keep auto-sizing.
     */
    var FORMNX_FIXED_HEIGHT = ':not([src*="fnxDynamicHeight=0"]):not([data-src*="fnxDynamicHeight=0"])';
    var FORMNX_RESIZE_SELECTOR = FORMNX_FRAME_SELECTOR.split(', ').map(function (selector) {
        return selector + FORMNX_FIXED_HEIGHT;
    }).join(', ');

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
    function findFormnxFrame(source) {
        if (!source) return null;

        var frames = document.querySelectorAll(FORMNX_FRAME_SELECTOR);
        for (var i = 0; i < frames.length; i++) {
            if (frames[i].contentWindow === source) return frames[i];
        }
        return null;
    }

    // Space (px) left between the top of the screen (or a fixed header) and the form.
    var FRAME_TOP_GAP = 16;

    /*
     * Height of a fixed / sticky header covering the top of the host page (0 if none),
     * so scrolling to the form doesn't leave its top hidden behind the site's menu bar.
     * A full-screen fixed layer (cookie wall, overlay) is not a header and is ignored.
     */
    function getFixedHeaderHeight() {
        var el = document.elementFromPoint(window.innerWidth / 2, 1);
        for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
            var position = window.getComputedStyle(el).position;
            if (position === 'fixed' || position === 'sticky') {
                var rect = el.getBoundingClientRect();
                return (rect.top <= 1 && rect.height < window.innerHeight / 3) ? Math.max(0, rect.bottom) : 0;
            }
        }
        return 0;
    }

    /*
     * Bring the top of the form into view, just below any fixed header. Nothing moves
     * when the form's top is already in the upper half of the screen.
     *
     * `instant` (sent by the form since D-34) jumps instead of animating: the form asks
     * for this right BEFORE it swaps page, so the host page is already in place when
     * the frame resizes. A smooth scroll would still be running then, and the
     * browser's scroll clamp on a page that just got shorter made the host jump.
     */
    function scrollHostToFrame(iframe, instant) {
        var offset = getFixedHeaderHeight() + FRAME_TOP_GAP;
        var frameTop = iframe.getBoundingClientRect().top;
        if (frameTop >= offset && frameTop <= window.innerHeight / 2) return;

        var top = window.pageYOffset + frameTop - offset;
        try {
            window.scrollTo({ top: top, left: 0, behavior: instant ? 'instant' : 'smooth' });
        } catch (e) {
            // Older browsers reject behavior: 'instant'.
            window.scrollTo(0, top);
        }
    }

    /*
     * Tracking params from the HOST page URL. An embedded form cannot see them
     * (they are not in the iframe src), so we hand them to the form, which saves
     * them with the submission.
     *
     * This script is cached on customer sites, so it forwards anything that looks
     * like a tracking param (utm_*, gclid / fbclid / msclkid ...) rather than a
     * fixed list; the form keeps only FormData::UTM_PARAM_KEYS. Other host params
     * (e.g. reset tokens) are never sent to the form.
     */
    var TRACKING_PARAM_PATTERN = /^utm_|clk?id$/i;

    function getHostUtmParams() {
        var params = {};
        try {
            new URLSearchParams(window.location.search).forEach(function (value, key) {
                if (value && TRACKING_PARAM_PATTERN.test(key)) params[key] = value;
            });
        } catch (e) {}
        return params;
    }

    function sendUtmParams(target) {
        // Always reply, even with no UTMs: the host page's current URL is the
        // source of truth, so an empty reply clears UTMs stored by an earlier visit.
        target.postMessage({ formnx_message: true, action: 'utmParams', utm_params: getHostUtmParams() }, '*');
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
        }, FORMNX_RESIZE_SELECTOR);

        // Listen for messages from the embedded form.
        window.addEventListener('message', function(event) {
            // Only trust messages that came from one of our own form iframes.
            if (!event.data || !event.data.formnx_message) return;
            var sourceFrame = findFormnxFrame(event.source);
            if (!sourceFrame) return;

            // The form asks for the host page's UTM params (see ShowForm captureUtmParams).
            if (event.data.action === 'getUtmParams') {
                sendUtmParams(event.source);
            }

            // Post-submit redirect set by the form owner.
            if (event.data.action === 'navigate') {
                window.top.location.href = event.data.url;
            }

            // Scroll the embedding page to the form (page change / thank-you message).
            if (event.data.action === 'scrollToTop') {
                if (event.data.is_middle_position) {
                    var iframeHeight = sourceFrame.getBoundingClientRect().height;
                    var halfIframeHeight = iframeHeight / 2;
                    var iframeTopOffset = sourceFrame.offsetTop;

                    window.scrollTo({
                        top: (halfIframeHeight + iframeTopOffset) - 350,
                        left: 0,
                        behavior: 'smooth'
                    });
                } else {
                    scrollHostToFrame(sourceFrame, event.data.instant);
                }
            }
        });

        /*
         * The form may have sent 'getUtmParams' before this listener existed
         * (widget init waits for iframe-resizer), so also push the UTMs to every
         * form frame now. Whichever of the two arrives first is used.
         */
        var frames = document.querySelectorAll(FORMNX_FRAME_SELECTOR);
        for (var i = 0; i < frames.length; i++) {
            if (frames[i].contentWindow) sendUtmParams(frames[i].contentWindow);
        }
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
