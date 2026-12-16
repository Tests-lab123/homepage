(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function () {
    // ----- FAQ accordion -----
    document.querySelectorAll('ul.accordion li').forEach(function (li) {
      var q = li.querySelector('h4.question, .question');
      if (!q) return;
      q.addEventListener('click', function () {
        var wasActive = q.classList.contains('active');
        document.querySelectorAll('ul.accordion .question.active').forEach(function (o) {
          o.classList.remove('active');
        });
        if (!wasActive) q.classList.add('active');
      });
    });

    // ----- Modal helpers -----
    function closeModal(m) { if (m) m.classList.remove('modal-open'); }
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var closeEl = t.closest('.modal a[aria-label="Close"], .modal button[aria-label="Close"]');
      if (closeEl) { closeModal(closeEl.closest('.modal')); return; }
      var open = t.closest('.modal.modal-open');
      if (open && !t.closest('.modal-box')) { closeModal(open); return; }
      var region = t.closest('#my-modal .region-button');
      if (region) closeModal(document.getElementById('my-modal'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.modal-open').forEach(closeModal);
      }
    });

    // Region / currency modal trigger
    var regionModal = document.getElementById('my-modal');
    document.querySelectorAll('.clicktrigger').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (regionModal) regionModal.classList.add('modal-open');
      });
    });

    // "What's included?" -> captured course-features modal
    var includedBtns = Array.prototype.filter.call(document.querySelectorAll('a'), function (a) {
      return a.textContent.trim() === "What's included?";
    });
    includedBtns.forEach(function (btn, i) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var m = document.querySelector('.modal[data-clone-modal="' + i + '"]');
        if (!m) return;
        document.querySelectorAll('.modal.modal-open').forEach(closeModal);
        m.classList.add('modal-open');
      });
    });

    // ----- Mobile menu -----
    var mUl = document.querySelector('header > ul.w-80') || document.querySelector('header ul.w-80');
    if (mUl) {
      var hdr = mUl.closest('header');
      var overlay = hdr ? hdr.querySelector(':scope > div.fixed.inset-0') : null;
      var openBtn = document.querySelector('a[aria-label="Open menu"]');
      function closePanels() {
        mUl.querySelectorAll(':scope > li > div.transform').forEach(function (p) {
          p.classList.add('-translate-x-full');
          p.classList.remove('translate-x-0');
        });
      }
      function openMenu() {
        mUl.classList.remove('-translate-x-full');
        mUl.classList.add('translate-x-0');
        if (overlay) overlay.style.display = '';
      }
      function closeMenu() {
        mUl.classList.add('-translate-x-full');
        mUl.classList.remove('translate-x-0');
        if (overlay) overlay.style.display = 'none';
        closePanels();
      }
      if (openBtn) openBtn.addEventListener('click', function (e) { e.preventDefault(); openMenu(); });
      if (overlay) overlay.addEventListener('click', closeMenu);
      var closeSpan = mUl.querySelector(':scope > span.flex');
      if (closeSpan) closeSpan.addEventListener('click', closeMenu);
      mUl.querySelectorAll(':scope > li > a.has-submenu').forEach(function (a) {
        a.addEventListener('click', function (e) {
          if (a.getAttribute('href') === '#') e.preventDefault();
          var li = a.closest('li');
          var panel = li ? li.querySelector(':scope > div.transform') : null;
          if (panel) { panel.classList.remove('-translate-x-full'); panel.classList.add('translate-x-0'); }
        });
      });
      mUl.querySelectorAll(':scope > li > div.transform > span').forEach(function (back) {
        back.addEventListener('click', function () {
          var panel = back.closest('div.transform');
          if (panel) { panel.classList.add('-translate-x-full'); panel.classList.remove('translate-x-0'); }
        });
      });
    }

    // ----- Carousels -----
    function initCarousel(root, idx) {
      var track = root.querySelector('.ssr-carousel-track');
      var slides = Array.prototype.slice.call(root.querySelectorAll('.ssr-carousel-slide'));
      var dots = root.querySelector('.ssr-carousel-dots');
      var prev = root.querySelector('.ssr-carousel-back-button');
      var next = root.querySelector('.ssr-carousel-next-button');
      if (!track || !slides.length || !dots) return;
      var n = slides.length;
      var firstDot = dots.querySelector('button');
      var origLabel = firstDot ? (firstDot.getAttribute('aria-label') || 'Go to Slide 1') : 'Go to Slide 1';
      var prefix = origLabel.replace(/\s+\d+$/, '');
      var pageMode = /Page$/.test(prefix);
      var state = { idx: 0, perView: 0, count: 0 };
      var arrowAria = !!(prev && prev.hasAttribute('aria-disabled'));
      function getPerView() {
        var w = window.innerWidth;
        if (idx <= 2) return w >= 740 ? 2 : 1;
        return w >= 1040 ? 3 : (w >= 740 ? 2 : 1);
      }
      function calcCount(pv) {
        return pageMode ? Math.ceil(n / pv) : Math.max(1, n - pv + 1);
      }
      function buildDots(count) {
        dots.innerHTML = '';
        for (var i = 0; i < count; i++) {
          var b = document.createElement('button');
          b.className = 'ssr-carousel-dot-button';
          b.setAttribute('aria-label', prefix + ' ' + (i + 1));
          var s = document.createElement('span');
          s.className = 'ssr-carousel-dot-icon';
          b.appendChild(s);
          (function (k) { b.addEventListener('click', function () { go(k); }); })(i);
          dots.appendChild(b);
        }
      }
      function update() {
        var pv = getPerView();
        var count = calcCount(pv);
        if (pv !== state.perView || count !== state.count) {
          state.perView = pv; state.count = count;
          buildDots(count);
          if (state.idx > count - 1) state.idx = count - 1;
        }
        var dotEls = dots.querySelectorAll('.ssr-carousel-dot-button');
        Array.prototype.forEach.call(dotEls, function (d, i) {
          if (i === state.idx) d.setAttribute('aria-disabled', 'true'); else d.removeAttribute('aria-disabled');
        });
        var target = pageMode ? state.idx * state.perView : state.idx;
        target = Math.max(0, Math.min(n - 1, target));
        var x = slides[target].offsetLeft - slides[0].offsetLeft;
        track.style.transform = 'translateX(-' + x + 'px)';
        if (arrowAria) {
          if (prev) { if (state.idx <= 0) prev.setAttribute('aria-disabled', 'true'); else prev.removeAttribute('aria-disabled'); }
          if (next) { if (state.idx >= state.count - 1) next.setAttribute('aria-disabled', 'true'); else next.removeAttribute('aria-disabled'); }
        }
      }
      function go(i) {
        state.idx = Math.max(0, Math.min(state.count - 1, i));
        update();
      }
      if (prev) prev.addEventListener('click', function () { go(state.idx - 1); });
      if (next) next.addEventListener('click', function () { go(state.idx + 1); });
      update();
      window.addEventListener('resize', update);
      window.addEventListener('load', update);
    }
    Array.prototype.forEach.call(document.querySelectorAll('.ssr-carousel'), function (c, i) {
      initCarousel(c, i);
    });

    // ----- Countdown (ticks from the captured snapshot) -----
    var cd = document.querySelector('.code-expires-bf');
    if (cd) {
      var dg = cd.querySelectorAll('.ct-digit');
      if (dg.length === 4) {
        var t = parseInt(dg[0].textContent, 10) * 86400 + parseInt(dg[1].textContent, 10) * 3600 + parseInt(dg[2].textContent, 10) * 60 + parseInt(dg[3].textContent, 10);
        setInterval(function () {
          if (t > 0) t--;
          var vals = [Math.floor(t / 86400), Math.floor((t % 86400) / 3600), Math.floor((t % 3600) / 60), t % 60];
          vals.forEach(function (v, i) { dg[i].textContent = String(v).padStart(2, '0'); });
        }, 1000);
      }
    }
  });
})();
