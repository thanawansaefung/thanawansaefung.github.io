/*
  Margin multiples chart. The SVG is already drawn in its final state in the HTML.
  This script grows the bars once when the chart comes into view and shows a small
  tooltip on hover or keyboard focus. With reduced motion the bars are never hidden.
*/
(function () {
  var charts = document.querySelectorAll('.mchart');
  if (!charts.length) return;
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function play(chart) {
    chart.setAttribute('data-anim', 'idle');
    void chart.offsetWidth;                      // restart the animation if it already ran
    chart.setAttribute('data-anim', 'play');
  }

  Array.prototype.forEach.call(charts, function (chart) {
    /* ----- grow once ----- */
    if (reduced) {
      chart.setAttribute('data-anim', 'done');
    } else if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { play(chart); io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(chart);
    } else {
      play(chart);
    }

    /* ----- tooltip ----- */
    var tip = chart.querySelector('.mtip');
    var bars = chart.querySelectorAll('.m-bar');
    function show(bar) {
      tip.textContent = bar.getAttribute('data-tip');
      tip.hidden = false;
      var box = chart.getBoundingClientRect();
      var fill = bar.querySelector('.m-fill').getBoundingClientRect();
      var x = fill.left + fill.width / 2 - box.left;
      var half = tip.offsetWidth / 2;
      x = Math.max(half, Math.min(box.width - half, x));
      tip.style.left = x + 'px';
      tip.style.top = Math.max(0, fill.top - box.top - 34) + 'px';
      Array.prototype.forEach.call(bars, function (b) { b.classList.toggle('is-on', b === bar); });
    }
    function hide() {
      tip.hidden = true;
      Array.prototype.forEach.call(bars, function (b) { b.classList.remove('is-on'); });
    }
    Array.prototype.forEach.call(bars, function (bar) {
      // The native <title> tooltip is the no-script fallback. Remove it so two tooltips never show.
      var t = bar.querySelector('title');
      if (t) t.parentNode.removeChild(t);
      bar.addEventListener('pointerenter', function () { show(bar); });
      bar.addEventListener('pointerleave', hide);
      bar.addEventListener('focus', function () { show(bar); });
      bar.addEventListener('blur', hide);
    });
  });

  /* ----- replay button on the case page ----- */
  var replay = document.getElementById('m-replay');
  if (replay && !reduced) {
    replay.hidden = false;
    replay.addEventListener('click', function () { play(document.getElementById('m-case')); });
  }
})();
