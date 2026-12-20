/*
  Output analysis model. Each replication simulates a 1-hour warm-up and then one 12-hour day of a two-stage
  queue and reports the average time a job spent waiting. The first hour is a
  warm-up and is thrown away. Two scenarios are compared: one or two stations at
  stage 2. All inputs are made up. Times are in minutes.
*/
(function () {
  var svg = document.getElementById('rep-svg');
  if (!svg) return;
  var out = { n: document.getElementById('rep-n'), a: document.getElementById('rep-a'), b: document.getElementById('rep-b') };
  var more = document.getElementById('rep-more');

  var DAY = 780, WARM_UP = 60;               // 1-hour warm-up, then a 12-hour day
  var MEAN = { arrive: 1.0, s1: 1.2, s2: 0.9 };    // stage 1 always has two stations
  var MAX = 30;
  // t values for a 95% confidence interval, by degrees of freedom (1 to 29)
  var T95 = [12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228, 2.201, 2.179, 2.160, 2.145, 2.131,
    2.120, 2.110, 2.101, 2.093, 2.086, 2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045];

  function simulate(seed, stations2) {
    var rand = TS.rng(seed);
    function expo(mean) { return -Math.log(1 - rand()) * mean; }
    function earliest(free) { var k = 0; for (var i = 1; i < free.length; i++) if (free[i] < free[k]) k = i; return k; }

    var jobs = [], t = 0;
    for (;;) { t += expo(MEAN.arrive); if (t > DAY) break; jobs.push({ arrive: t, wait: 0, leave1: 0 }); }

    var free = [0, 0];
    jobs.forEach(function (j) {
      var k = earliest(free), start = Math.max(j.arrive, free[k]);
      j.wait = start - j.arrive;
      j.leave1 = start + expo(MEAN.s1);
      free[k] = j.leave1;
    });

    var free2 = stations2 === 1 ? [0] : [0, 0];
    jobs.slice().sort(function (a, b) { return a.leave1 - b.leave1; }).forEach(function (j) {
      var k = earliest(free2), start = Math.max(j.leave1, free2[k]);
      j.wait += start - j.leave1;
      free2[k] = start + expo(MEAN.s2);
    });

    var sum = 0, n = 0;
    jobs.forEach(function (j) { if (j.arrive >= WARM_UP) { sum += j.wait; n++; } });
    return sum / n;
  }

  function summary(values) {
    var n = values.length, mean = 0, ss = 0;
    values.forEach(function (v) { mean += v; });
    mean /= n;
    values.forEach(function (v) { ss += (v - mean) * (v - mean); });
    var half = n > 1 ? T95[n - 2] * Math.sqrt(ss / (n - 1)) / Math.sqrt(n) : 0;
    return { mean: mean, half: half };
  }

  /* ----- drawing ----- */

  var runs = { one: [], two: [] };
  var X0 = 16, X1 = 544;

  function row(label, values, stats, y, X) {
    TS.svg('text', { x: X0, y: y, 'class': 'chart-strong' }, svg, label);
    values.forEach(function (v, i) {
      TS.svg('circle', { cx: X(v).toFixed(1), cy: y + 24 + ((i * 7) % 13) - 6, r: 4.5, 'class': 'rep-dot' }, svg);
    });
    var cy = y + 48;
    TS.svg('path', { d: 'M' + X(Math.max(0, stats.mean - stats.half)).toFixed(1) + ' ' + cy + 'H' + X(stats.mean + stats.half).toFixed(1), 'class': 'rep-ci' }, svg);
    TS.svg('circle', { cx: X(stats.mean).toFixed(1), cy: cy, r: 6.5, 'class': 'rep-mean' }, svg);
  }

  function draw() {
    TS.clear(svg);
    var a = summary(runs.one), b = summary(runs.two);
    var top = 12;
    runs.one.concat(runs.two).forEach(function (v) { top = Math.max(top, v); });
    top = Math.ceil(top / 4) * 4;
    function X(v) { return X0 + (v / top) * (X1 - X0); }

    var tick = top > 24 ? 8 : 4;
    for (var t = 0; t <= top; t += tick) {
      TS.svg('path', { d: 'M' + X(t) + ' 10V190', 'class': 'chart-tick' }, svg);
      TS.svg('text', { x: X(t), y: 206, 'class': 'chart-axis', 'text-anchor': t === 0 ? 'start' : 'middle' }, svg, String(t));
    }
    TS.svg('path', { d: 'M' + X0 + ' 190H' + X1, 'class': 'chart-rule' }, svg);
    TS.svg('text', { x: X0, y: 226, 'class': 'chart-axis' }, svg, 'Average wait in minutes');
    row('One station at stage 2', runs.one, a, 26, X);
    row('Two stations at stage 2', runs.two, b, 110, X);

    out.n.textContent = String(runs.one.length);
    out.a.textContent = a.mean.toFixed(1) + ' ± ' + a.half.toFixed(1) + ' min';
    out.b.textContent = b.mean.toFixed(1) + ' ± ' + b.half.toFixed(1) + ' min';
    more.disabled = runs.one.length >= MAX;
    more.textContent = more.disabled ? 'That is 30 replications' : 'Run 5 more replications';
    svg.setAttribute('aria-label', 'After ' + runs.one.length + ' replications the average wait is ' + out.a.textContent +
      ' with one station at stage 2 and ' + out.b.textContent + ' with two stations.');
  }

  function add(count) {
    for (var i = 0; i < count && runs.one.length < MAX; i++) {
      var seed = 100 + runs.one.length * 17 + round * 1000;
      runs.one.push(simulate(seed, 1));
      runs.two.push(simulate(seed, 2));
    }
    draw();
  }

  var round = 0;
  more.addEventListener('click', function () { add(5); });
  document.getElementById('rep-reset').addEventListener('click', function () {
    round++; runs = { one: [], two: [] }; add(5);
  });
  add(5);
})();
