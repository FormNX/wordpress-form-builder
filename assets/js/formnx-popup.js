/* synced from form-gen-ai (resources/js/popupModal.js + resources/js/formnx-popup.js) @ 2be452f0 — do not edit here; run npm run sync-embed */
(function () {
/**
 * popupModal.js: the FormNX popup box (a dark overlay with the form in an iframe), shared by
 *   - formnx-popup.js, the hosted embed script customers paste (bundled into it at build time), and
 *   - the builder's Preview (PreviewModal.vue, D-146), so the owner sees the form in the same box people get.
 *
 * Moved here unchanged from formnx-popup.js; the builder adds three options that the embed never sets:
 *   header       an element shown above the box (the preview's control bar)
 *   boxStyle     inline styles for the box instead of the default 640 x 760 (desktop / phone size)
 *   onClose      called once the popup has closed (Esc, close button, backdrop)
 * and uses the returned handle ({ close, frame, setBoxStyle }) to resize the box and reload the form.
 */

var OVERLAY_Z = 2147483600; // sit above almost everything on the host page

/**
 * Open the popup for a form URL.
 *
 * @param {string} url   the form's public URL (or a builder preview URL)
 * @param {Object} opts  showClose, fullscreen, header, boxStyle, onClose
 * @returns {{close: Function, frame: HTMLIFrameElement, setBoxStyle: Function}}
 */
function buildModal(url, opts) {
    opts = opts || {};
    // Append ?iframe=true so the form renders in its clean embedded view.
    var src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'iframe=true';

    /*
     * D-88: popup codes made for "Clean" (version 2) forms carry fnxEmbed=2 in the form URL. Tell the form it is
     * in a popup (fnxPopup=1: no card, its own background) and fit the box to the form (fitBox below). Codes
     * without fnxEmbed=2 keep the fixed 640 x 760 box exactly as before.
     */
    var fitToForm = /[?&]fnxEmbed=2(&|#|$)/.test(url);
    if (fitToForm) src += '&fnxPopup=1';

    /*
     * Forward the host page's tracking params (utm_*, gclid / fbclid / msclkid ...)
     * to the form so they are saved with the submission (the form only sees its
     * own iframe src). Params already in the form URL win. Matched by pattern,
     * not a fixed list, because this script is cached on customer sites; the
     * form keeps only FormData::UTM_PARAM_KEYS.
     */
    try {
        var formParams = new URLSearchParams(src.split('?')[1] || '');
        new URLSearchParams(window.location.search).forEach(function (value, key) {
            if (value && /^utm_|clk?id$/i.test(key) && !formParams.has(key)) {
                src += '&' + encodeURIComponent(key) + '=' + encodeURIComponent(value);
            }
        });
    } catch (e) {}

    var overlay = document.createElement('div');
    var o = overlay.style;
    o.position = 'fixed';
    o.top = '0'; o.left = '0'; o.right = '0'; o.bottom = '0';
    o.background = 'rgba(0,0,0,0.6)';
    o.zIndex = String(OVERLAY_Z);
    o.display = 'flex';
    o.alignItems = 'center';
    o.justifyContent = 'center';
    o.padding = opts.fullscreen ? '0' : '16px';
    o.boxSizing = 'border-box';

    var box = document.createElement('div');
    var b = box.style;
    b.position = 'relative';
    b.background = '#fff';
    b.borderRadius = opts.fullscreen ? '0' : '10px';
    b.overflow = 'hidden';
    b.boxShadow = '0 10px 40px rgba(0,0,0,0.25)';
    b.width = opts.fullscreen ? '100%' : 'min(640px, 96vw)';
    b.height = opts.fullscreen ? '100%' : 'min(760px, 92vh)';
    b.maxWidth = '100%';
    b.maxHeight = '100%';

    // Builder preview: its bar sits above the box, flush with the top of the window, the box under it
    if (opts.header) {
        o.flexDirection = 'column';
        o.justifyContent = 'flex-start';
        o.paddingTop = '0';
        o.gap = '12px';
        overlay.appendChild(opts.header);
    }
    function setBoxStyle(style) {
        for (var key in style) {
            if (Object.prototype.hasOwnProperty.call(style, key)) b[key] = style[key];
        }
    }
    if (opts.boxStyle) setBoxStyle(opts.boxStyle);

    var frame = document.createElement('iframe');
    frame.src = src;
    frame.title = 'FormNX form';
    frame.setAttribute('frameborder', '0');
    frame.setAttribute('allow', 'camera; microphone');
    var f = frame.style;
    f.width = '100%';
    f.height = '100%';
    f.border = '0';
    f.display = 'block';

    box.appendChild(frame);

    /*
     * D-88 (fitToForm only): the form reports its height and page colour (form/layout.blade.php,
     * 'formnx:popup-size'). The box takes that height, at most 92% of the window, and the form's colour, so no
     * white band shows under a short or dark form. Under 600px wide the box is a full-screen sheet. The
     * full-screen option keeps today's full-window box.
     */
    var formHeight = 0;
    var phoneQuery = window.matchMedia ? window.matchMedia('(max-width: 599.98px)') : null;
    function fitBox() {
        if (opts.fullscreen) return;
        var sheet = !!(phoneQuery && phoneQuery.matches);
        o.padding = sheet ? '0' : '16px';
        b.borderRadius = sheet ? '0' : '10px';
        b.width = sheet ? '100%' : 'min(640px, 96vw)';
        b.height = sheet ? '100%' : (formHeight ? 'min(' + formHeight + 'px, 92vh)' : 'min(760px, 92vh)');
    }
    function onFormMessage(e) {
        var data = e.data;
        if (e.source !== frame.contentWindow || !data || data.type !== 'formnx:popup-size') return;
        if (typeof data.height === 'number' && data.height > 0) formHeight = Math.ceil(data.height);
        if (typeof data.background === 'string' && /^rgba?\([\d.,\s]+\)$/.test(data.background)
            && !/^rgba\(.*,\s*0\)$/.test(data.background)) {
            b.background = data.background;
        }
        fitBox();
    }
    if (fitToForm) {
        window.addEventListener('message', onFormMessage);
        if (phoneQuery && phoneQuery.addEventListener) phoneQuery.addEventListener('change', fitBox);
        fitBox();
    }

    var closed = false;
    function close() {
        if (closed) return;
        closed = true;
        window.removeEventListener('keydown', onKey);
        if (fitToForm) {
            window.removeEventListener('message', onFormMessage);
            if (phoneQuery && phoneQuery.removeEventListener) phoneQuery.removeEventListener('change', fitBox);
        }
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        document.documentElement.style.overflow = prevHtmlOverflow;
        if (typeof opts.onClose === 'function') opts.onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    if (opts.showClose) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Close');
        btn.innerHTML = '&times;';
        var c = btn.style;
        c.position = 'absolute';
        c.top = '8px'; c.right = '8px';
        c.width = '32px'; c.height = '32px';
        c.lineHeight = '30px';
        c.fontSize = '22px';
        c.border = '0';
        c.borderRadius = '50%';
        c.background = 'rgba(0,0,0,0.55)';
        c.color = '#fff';
        c.cursor = 'pointer';
        c.zIndex = '2';
        c.padding = '0';
        btn.addEventListener('click', close);
        box.appendChild(btn);

        // Backdrop click closes only when the close affordance is enabled.
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) close();
        });
    }

    window.addEventListener('keydown', onKey);

    // Lock host page scroll while the modal is open.
    var prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    overlay.appendChild(box);
    document.body.appendChild(overlay);
    return { close: close, frame: frame, setBoxStyle: setBoxStyle };
}

/**
 * formnx-popup.js — FormNX hosted popup embed script.
 *
 * Replaces the old self-contained Fancybox + inline-handler blob. The embed
 * snippet a user pastes is now just a trigger element carrying data-* config
 * plus one <script src> tag — no inline event handlers (CSP-safe), no external
 * lightbox dependency.
 *
 * Trigger element (button or hidden div) attributes:
 *   data-formnx-popup       (required)  form URL
 *   data-formnx-trigger     comma list: button,delayed,scroll,exit  (default button)
 *   data-formnx-delay       seconds for the "delayed" trigger        (default 4)
 *   data-formnx-scroll      scroll % for the "scroll" trigger        (default 60)
 *   data-formnx-close       "false" to hide the modal close button   (default true)
 *   data-formnx-fullscreen  "true" for a near-fullscreen modal       (default false)
 *
 * fnxEmbed=2 in the form URL (new codes for "Clean" forms, D-88): the box fits the form's height and colour, and
 * is a full-screen sheet under 600px. See buildModal.
 *
 * Backward compatibility: older embeds use their own frozen inline code and do
 * not load this file, so they are unaffected by anything here.
 *
 * The popup box itself is in popupModal.js (bundled into this file at build time), shared with the builder's
 * Preview so the owner previews the form in the same box (D-146).
 */

(function () {
    'use strict';

    function setup(el) {
        if (el.getAttribute('data-fnx-ready')) return;

        // Primary attribute is data-formnx="<url>" (add it to ANY element to make
        // it open the form). data-formnx-popup is kept as an alias for safety.
        var url = el.getAttribute('data-formnx') || el.getAttribute('data-formnx-popup');
        if (!url) return;
        el.setAttribute('data-fnx-ready', '1');

        var triggers = (el.getAttribute('data-formnx-trigger') || 'button')
            .split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        var opts = {
            showClose: el.getAttribute('data-formnx-close') !== 'false',
            fullscreen: el.getAttribute('data-formnx-fullscreen') === 'true'
        };

        function open() { buildModal(url, opts); }

        // Auto-triggers (delayed / scroll / exit) fire at most once per page load.
        var autoFired = false;
        function autoOpen() {
            if (autoFired) return;
            autoFired = true;
            open();
        }

        if (triggers.indexOf('button') !== -1) {
            // Reopenable on every click. (Hover styling is left to the host
            // page's own CSS — no data attribute / JS swap needed.)
            el.addEventListener('click', function (e) { e.preventDefault(); open(); });
        }

        if (triggers.indexOf('delayed') !== -1) {
            var delay = parseInt(el.getAttribute('data-formnx-delay') || '4', 10);
            setTimeout(autoOpen, (isNaN(delay) ? 4 : delay) * 1000);
        }

        if (triggers.indexOf('scroll') !== -1) {
            var pct = parseInt(el.getAttribute('data-formnx-scroll') || '60', 10);
            if (isNaN(pct)) pct = 60;
            var ticking = false;
            var onScroll = function () {
                if (ticking) return;
                ticking = true;
                window.requestAnimationFrame(function () {
                    ticking = false;
                    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
                    // Guard divide-by-zero on short (non-scrollable) pages.
                    var scrolled = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
                    if (scrolled >= pct) {
                        window.removeEventListener('scroll', onScroll);
                        autoOpen();
                    }
                });
            };
            window.addEventListener('scroll', onScroll, { passive: true });
        }

        if (triggers.indexOf('exit') !== -1) {
            // Real exit-intent: pointer leaving the top edge of the viewport.
            var onLeave = function (e) {
                if (e.clientY <= 0) {
                    document.removeEventListener('mouseleave', onLeave);
                    autoOpen();
                }
            };
            document.addEventListener('mouseleave', onLeave);
        }
    }

    function init() {
        var els = document.querySelectorAll('[data-formnx], [data-formnx-popup]');
        for (var i = 0; i < els.length; i++) setup(els[i]);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
})();
