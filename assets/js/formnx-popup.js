/* synced from form-gen-ai (resources/js/formnx-popup.js) @ 63b49fd3 — do not edit here; run npm run sync-embed */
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
 * Backward compatibility: older embeds use their own frozen inline code and do
 * not load this file, so they are unaffected by anything here.
 */
(function () {
    'use strict';

    var OVERLAY_Z = 2147483600; // sit above almost everything on the host page

    function buildModal(url, opts) {
        // Append ?iframe=true so the form renders in its clean embedded view.
        var src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'iframe=true';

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

        function close() {
            window.removeEventListener('keydown', onKey);
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
            document.documentElement.style.overflow = prevHtmlOverflow;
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
        return close;
    }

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
