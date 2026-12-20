/*
  Project icons on the home page. Hover and keyboard focus play them through CSS alone.
  On touch screens, which have no hover, each icon plays once when its row scrolls into view.
  Without JavaScript or with reduced motion the icons show their resting frame.
*/
(function () {
  if (!window.matchMedia || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: none)').matches) return;

  var rows = document.querySelectorAll('.work-row');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var row = e.target;
      io.unobserve(row);
      row.classList.add('play');
      setTimeout(function () { row.classList.remove('play'); }, 2200);
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(rows, function (r) { io.observe(r); });
})();
