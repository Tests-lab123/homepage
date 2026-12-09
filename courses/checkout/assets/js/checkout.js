/*
 * Interactions for the static checkout replica (design preview only).
 * Presentation only: nothing is validated server-side, submitted or stored.
 */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* 1. Mobile "View summary" toggle */
  var toggle = $('[data-cy="summary-jump"]');
  var mini = $('#ck-mini-summary');
  if (toggle && mini) {
    var chevron = $('svg', toggle);
    var label = $('span.inline-flex', toggle);
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      mini.hidden = open;
      if (chevron) { chevron.classList.toggle('rotate-180', !open); }
      if (label) {
        for (var i = 0; i < label.childNodes.length; i++) {
          var n = label.childNodes[i];
          if (n.nodeType === 3 && /(View|Hide) summary/.test(n.nodeValue)) {
            n.nodeValue = n.nodeValue.replace(/(View|Hide) summary/, open ? 'View summary' : 'Hide summary');
          }
        }
      }
    });
  }

  /* 2. Reviews carousel (dots + swipe), same slide-order mechanics as the prototype */
  var car = $('.ssr-carousel');
  if (car) {
    var slides = $$('.ssr-carousel-slide', car);
    var dots = $$('.ssr-carousel-dot-button', car);
    var live = $('.ssr-carousel-visually-hidden', car);
    var track = $('.ssr-carousel-track', car);
    var total = slides.length;
    var current = 0;
    var go = function (k) {
      k = ((k % total) + total) % total;
      current = k;
      slides.forEach(function (s, i) { s.style.order = String(((i - k) % total + total) % total); });
      dots.forEach(function (d, i) {
        if (i === k) { d.setAttribute('aria-disabled', 'true'); } else { d.removeAttribute('aria-disabled'); }
      });
      if (live) { live.textContent = 'Page ' + (k + 1) + ' of ' + total; }
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (track && track.animate && !reduceMotion) {
        track.animate([{ transform: 'translateX(24px)', opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'ease-out' });
      }
    };
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    var x0 = null;
    car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (x0 === null) { return; }
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) { go(current + (dx < 0 ? 1 : -1)); }
    });
  }

  /* 3. Step 1 form: client-side validation messages only */
  var form = $('form[data-cy="email-capture"]');
  if (form) {
    var fields = [
      { el: $('#ck-email'), msg: 'Please enter a valid email address.', ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
      { el: $('#ck-firstname'), msg: 'Please enter your first name.', ok: function (v) { return v.trim().length > 0; } },
      { el: $('#ck-lastname'), msg: 'Please enter your last name.', ok: function (v) { return v.trim().length > 0; } }
    ];
    var setError = function (f, on) {
      var next = f.el.nextElementSibling;
      var has = !!(next && next.hasAttribute('data-clone-error'));
      f.el.classList.toggle('ck-field--error', on);
      if (on && !has) {
        var p = document.createElement('p');
        p.className = 'text-red-600 text-sm mt-1';
        p.setAttribute('data-clone-error', '');
        p.textContent = f.msg;
        f.el.insertAdjacentElement('afterend', p);
      } else if (!on && has) {
        next.parentNode.removeChild(next);
      }
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      fields.forEach(function (f) { setError(f, !f.ok(f.el.value)); });
    });
    fields.forEach(function (f) {
      f.el.addEventListener('input', function () { if (f.ok(f.el.value)) { setError(f, false); } });
    });
  }

  /* 4. "Log in" <-> "Check out as a new customer" card swap */
  var account = $('.ck-account:not([data-clone-state])');
  var login = $('[data-clone-state="login"]');
  if (account && login) {
    var show = function (which) {
      account.style.display = which === 'login' ? 'none' : '';
      login.style.display = which === 'login' ? '' : 'none';
    };
    var goLogin = $('[data-cy="go-to-login"]', account);
    var goGuest = $('[data-cy="use-different-email"]', login);
    var loginForm = $('form[data-cy="login-form"]', login);
    if (goLogin) { goLogin.addEventListener('click', function () { show('login'); }); }
    if (goGuest) { goGuest.addEventListener('click', function () { show('guest'); }); }
    if (loginForm) { loginForm.addEventListener('submit', function (e) { e.preventDefault(); }); }
  }
})();
