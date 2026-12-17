/* Shared helpers for the working models. Loaded on every page. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';

  window.TS = {
    reduced: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches),

    // Seeded random numbers, so every visitor sees the same first picture.
    rng: function (seed) {
      return function () {
        seed |= 0; seed = seed + 0x6D2B79F5 | 0;
        var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    },

    // Read a colour from the stylesheet so canvases follow light and dark mode.
    css: function (name) {
      return getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim();
    },

    // Create an SVG element.
    svg: function (tag, attrs, parent, text) {
      var el = document.createElementNS(NS, tag);
      for (var k in attrs) el.setAttribute(k, attrs[k]);
      if (text != null) el.textContent = text;
      if (parent) parent.appendChild(el);
      return el;
    },

    clear: function (el) { while (el.firstChild) el.removeChild(el.firstChild); },

    // A group of buttons where exactly one is pressed.
    pickOne: function (group, attr, onPick) {
      var buttons = group.querySelectorAll('button');
      group.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i] === b));
        onPick(b.getAttribute(attr));
      });
    },

    // Run start() while the element is on screen and the tab is visible, stop() otherwise.
    whileVisible: function (el, start, stop) {
      var onScreen = true;
      function check() { if (onScreen && !document.hidden) start(); else stop(); }
      document.addEventListener('visibilitychange', check);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; check(); }).observe(el);
      }
      check();
    }
  };
})();
