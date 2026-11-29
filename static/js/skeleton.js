/* Skeleton loading screen: when a link is clicked or a form is submitted, a shimmering
   placeholder page covers the content area until the next page arrives (YouTube style).
   It only appears if loading takes longer than ~120 ms, so fast pages never flash. */
(function () {
    'use strict';
    var overlay = null, showTimer = null, killTimer = null;

    function card() {
        return '<div class="sk-card"><span class="sk-b sk-img"></span><div class="sk-row"><span class="sk-b sk-av"></span>' +
            '<div class="sk-lines"><span class="sk-b sk-line w1"></span><span class="sk-b sk-line w2"></span><span class="sk-b sk-line w3"></span></div></div></div>';
    }
    function build() {
        var o = document.createElement('div');
        o.className = 'sk-overlay'; o.setAttribute('aria-hidden', 'true');
        var cards = ''; for (var i = 0; i < 6; i++) cards += card();
        o.innerHTML = '<div class="sk-in"><span class="sk-b sk-title"></span><span class="sk-b sk-sub"></span>' +
            '<div class="sk-tabs"><span class="sk-b"></span><span class="sk-b"></span><span class="sk-b"></span><span class="sk-b"></span><span class="sk-b"></span></div>' +
            '<div class="sk-grid">' + cards + '</div></div>';
        return o;
    }
    function place(o) {                       // cover only the content area, so the sidebar / masthead stay put
        var m = document.querySelector('.main') || document.querySelector('main');
        var r = m ? m.getBoundingClientRect() : null;
        if (r && r.width > 200 && r.top < window.innerHeight * 0.5) {
            o.style.top = Math.max(0, r.top) + 'px'; o.style.left = Math.max(0, r.left) + 'px';
        } else { o.style.top = '0px'; o.style.left = '0px'; }
    }
    function show() {
        if (overlay) return;
        overlay = build(); place(overlay); document.body.appendChild(overlay);
        void overlay.offsetWidth; overlay.classList.add('on');
        killTimer = setTimeout(hide, 10000);   // safety: downloads and failed loads never leave it stuck
    }
    function hide() {
        clearTimeout(showTimer); clearTimeout(killTimer);
        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
        overlay = null;
    }
    function arm() { clearTimeout(showTimer); showTimer = setTimeout(show, 120); }

    document.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var a = e.target.closest && e.target.closest('a[href]');
        if (!a || a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-no-skeleton')) return;
        var h = a.getAttribute('href') || '';
        if (!h || h.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(h)) return;
        var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
        if (u.origin !== location.origin) return;
        if (u.pathname === location.pathname && u.search === location.search) return;   // same page / hash jump
        arm();
    });
    document.addEventListener('submit', function (e) {
        if (e.defaultPrevented || (e.target.hasAttribute && e.target.hasAttribute('data-no-skeleton'))) return;
        arm();
    });
    window.addEventListener('pageshow', hide);      // coming back with the browser's Back button
    window.addEventListener('pagehide', function () { clearTimeout(showTimer); });
})();
