/*
  Input analysis model. Draws a made-up sample of 150 service times, fits three
  distributions to it and scores each fit with the Kolmogorov-Smirnov distance
  (the largest gap between the data's cumulative curve and the fitted one).
*/
(function () {
  var svg = document.getElementById('fit-svg');
  if (!svg) return;
  var rows = document.getElementById('fit-rows');
  var N = 150, BINS = 16;
  var PLOT = { x0: 28, x1: 546, y0: 14, y1: 214 };
  var NAMES = { exponential: 'Exponential', normal: 'Normal', lognormal: 'Lognormal' };

  /* ----- statistics ----- */

  function erf(x) {                                // Abramowitz and Stegun 7.1.26
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  function phi(z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

  function sample(seed) {
    var rand = TS.rng(seed);
    function z() { return Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand()); }
    var kind = seed === 3 ? 1 : Math.floor(rand() * 3);   // the first sample is lognormal
    var data = [];
    while (data.length < N) {
      var v = kind === 0 ? -Math.log(1 - rand()) * 3 : kind === 1 ? Math.exp(1 + 0.5 * z()) : 5 + 1.2 * z();
      if (v > 0.05) data.push(v);
    }
    return data.sort(function (a, b) { return a - b; });
  }

  function fitAll(data) {
    var n = data.length, sum = 0, sumLog = 0, i;
    for (i = 0; i < n; i++) { sum += data[i]; sumLog += Math.log(data[i]); }
    var mean = sum / n, meanLog = sumLog / n, ss = 0, ssLog = 0;
    for (i = 0; i < n; i++) { ss += Math.pow(data[i] - mean, 2); ssLog += Math.pow(Math.log(data[i]) - meanLog, 2); }
    var sd = Math.sqrt(ss / (n - 1)), sdLog = Math.sqrt(ssLog / (n - 1));
    var fits = {
      exponential: {
        pdf: function (x) { return Math.exp(-x / mean) / mean; },
        cdf: function (x) { return 1 - Math.exp(-x / mean); }
      },
      normal: {
        pdf: function (x) { return phi((x - mean) / sd) / sd; },
        cdf: function (x) { return Phi((x - mean) / sd); }
      },
      lognormal: {
        pdf: function (x) { return x <= 0 ? 0 : phi((Math.log(x) - meanLog) / sdLog) / (x * sdLog); },
        cdf: function (x) { return x <= 0 ? 0 : Phi((Math.log(x) - meanLog) / sdLog); }
      }
    };
    for (var key in fits) {
      var d = 0;
      for (i = 0; i < n; i++) {
        var F = fits[key].cdf(data[i]);
        d = Math.max(d, (i + 1) / n - F, F - i / n);
      }
      fits[key].ks = d;
    }
    return fits;
  }

  /* ----- drawing ----- */

  var seed = 3, picked = 'exponential', data, fits;

  function draw() {
    TS.clear(svg);
    var xmax = Math.ceil(data[N - 1]), width = xmax / BINS, counts = [], i;
    for (i = 0; i < BINS; i++) counts.push(0);
    data.forEach(function (v) { counts[Math.min(BINS - 1, Math.floor(v / width))]++; });
    var top = 0;
    counts.forEach(function (c) { top = Math.max(top, c / (N * width)); });
    top *= 1.3;
    function X(v) { return PLOT.x0 + (v / xmax) * (PLOT.x1 - PLOT.x0); }
    function Y(v) { return PLOT.y1 - Math.min(1, v / top) * (PLOT.y1 - PLOT.y0); }

    counts.forEach(function (c, k) {
      var y = Y(c / (N * width));
      TS.svg('rect', { x: X(k * width), y: y, width: X(width) - X(0), height: PLOT.y1 - y, 'class': 'bar-hist' }, svg);
    });
    var d = '';
    for (i = 0; i <= 200; i++) {
      var v = (i / 200) * xmax;
      d += (i ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(fits[picked].pdf(v)).toFixed(1);
    }
    TS.svg('path', { d: d, 'class': 'curve' }, svg);

    TS.svg('path', { d: 'M' + PLOT.x0 + ' ' + PLOT.y1 + 'H' + PLOT.x1, 'class': 'chart-rule' }, svg);
    var stepSize = xmax > 12 ? 2 : 1;
    for (var t = 0; t <= xmax; t += stepSize) {
      TS.svg('path', { d: 'M' + X(t) + ' ' + PLOT.y1 + 'v6', 'class': 'chart-rule' }, svg);
      TS.svg('text', { x: X(t), y: PLOT.y1 + 22, 'class': 'chart-axis', 'text-anchor': 'middle' }, svg, String(t));
    }
    TS.svg('text', { x: PLOT.x0, y: 254, 'class': 'chart-axis' }, svg, 'Service time in minutes');

    var best = null, key;
    for (key in fits) if (!best || fits[key].ks < fits[best].ks) best = key;
    TS.clear(rows);
    for (key in fits) {
      var tr = document.createElement('tr');
      if (key === picked) tr.className = 'picked';
      [NAMES[key], fits[key].ks.toFixed(3), key === best ? 'Closest fit' : ''].forEach(function (text, col) {
        var td = document.createElement('td');
        td.textContent = text;
        if (col === 2) td.className = 'best';
        tr.appendChild(td);
      });
      rows.appendChild(tr);
    }
    svg.setAttribute('aria-label', 'Histogram of 150 made-up service times with a fitted ' + NAMES[picked].toLowerCase() +
      ' curve. The closest fit is ' + NAMES[best].toLowerCase() + '.');
  }

  function fresh() { data = sample(seed); fits = fitAll(data); draw(); }

  TS.pickOne(document.getElementById('fit-pick'), 'data-dist', function (key) { picked = key; draw(); });
  document.getElementById('fit-new').addEventListener('click', function () { seed++; fresh(); });
  fresh();
})();
