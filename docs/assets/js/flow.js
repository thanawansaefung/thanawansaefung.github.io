/*
  Home page model: a two-stage queue.
  Jobs arrive at random, are served at stage 1 (two stations), then at stage 2 (one station).
  Stage 2 is too slow, so its line fills up and blocks stage 1. Adding a station clears it.
  All times are in seconds and are made up for the page.
*/
(function () {
  var line = document.getElementById('flow-line');
  var chart = document.getElementById('flow-chart');
  if (!line || !line.getContext || !chart) return;
  var ctx = line.getContext('2d'), cctx = chart.getContext('2d');
  var out = {
    q1: document.getElementById('flow-q1'),
    q2: document.getElementById('flow-q2'),
    rate: document.getElementById('flow-rate')
  };
  var btn = document.getElementById('flow-toggle');
  var title = document.getElementById('flow-title'), stuckTitle = title.textContent;

  var MEAN = { arrive: 0.8, s1: 1.2, s2: 1.0 };    // mean seconds between arrivals and per service
  var SAMPLE = 0.5, KEEP = 120;                    // chart keeps 120 samples, one per half second
  var rand = TS.rng(7);
  // time to the next arrival: random, averaging MEAN.arrive
  function gap() { return -Math.log((1 - rand()) * (1 - rand())) * MEAN.arrive / 2; }
  // a service time: anywhere from 60% to 140% of the mean
  function service(mean) { return mean * (0.6 + 0.8 * rand()); }

  var W = 0, H = 0, CW = 0, CH = 0, L = {}, colors = {}, colorAge = 0;
  var jobs = [], q1 = [], q2 = [], srv1 = [null, null], srv2 = [null];
  var clock = 0, nextArrival = 0, nextSample = 0, lastText = -1;
  var history = [], finished = [], pendingMark = false;

  function size(canvas, c, minH) {
    var r = canvas.getBoundingClientRect();
    var w = Math.max(240, r.width), h = Math.max(minH, r.height);
    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [w, h];
  }

  function layout() {
    var a = size(line, ctx, 160); W = a[0]; H = a[1];
    var b = size(chart, cctx, 40); CW = b[0]; CH = b[1];
    var gap = 16, bw = 60, pad = 14;
    var cap1 = W < 460 ? 3 : 5;
    var s1x = pad + cap1 * gap + 14;
    var s2x = W - pad - bw - 30;
    var cap2 = Math.max(3, Math.min(22, Math.floor((s2x - (s1x + bw) - 26) / gap)));
    L = { gap: gap, bw: bw, cap1: cap1, cap2: cap2, s1x: s1x, s2x: s2x, mid: H / 2 - 16 };
  }

  /* ----- the simulation ----- */

  function fillStage2() {
    for (var k = 0; k < srv2.length; k++) {
      if (!srv2[k] && q2.length) { var j = q2.shift(); j.st = 's2'; j.end = clock + service(MEAN.s2); srv2[k] = j; }
    }
  }

  function blockedCount() {
    var n = 0;
    for (var k = 0; k < srv1.length; k++) if (srv1[k] && srv1[k].blocked) n++;
    return n;
  }

  function step(dt) {
    clock += dt;
    var k, j;
    // arrivals join the stage 1 line if there is room
    while (clock >= nextArrival) {
      if (q1.length < L.cap1) { j = { st: 'q1', x: -10, y: L.mid, tx: 0, ty: 0, end: 0, blocked: false }; jobs.push(j); q1.push(j); }
      nextArrival += gap();
    }
    // stage 2 finishes jobs
    for (k = 0; k < srv2.length; k++) {
      j = srv2[k];
      if (j && clock >= j.end) { j.st = 'done'; finished.push(clock); srv2[k] = null; }
    }
    fillStage2();
    // stage 1 hands jobs to the stage 2 line, or holds them if that line is full
    for (k = 0; k < srv1.length; k++) {
      j = srv1[k];
      if (j && clock >= j.end) {
        if (q2.length < L.cap2) { j.st = 'q2'; j.blocked = false; q2.push(j); srv1[k] = null; }
        else { j.blocked = true; }
      }
    }
    fillStage2();
    for (k = 0; k < srv1.length; k++) {
      if (!srv1[k] && q1.length) { j = q1.shift(); j.st = 's1'; j.blocked = false; j.end = clock + service(MEAN.s1); srv1[k] = j; }
    }
    // record the stage 2 line for the chart
    while (clock >= nextSample) {
      history.push({ n: q2.length + blockedCount(), mark: pendingMark });
      pendingMark = false;
      if (history.length > KEEP) history.shift();
      nextSample += SAMPLE;
    }
    while (finished.length && finished[0] < clock - 30) finished.shift();
  }

  /* ----- drawing ----- */

  function serverY(count, k) { return count === 1 ? L.mid : L.mid - 24 + k * 48; }

  function setTargets() {
    var i;
    for (i = 0; i < q1.length; i++) { q1[i].tx = L.s1x - 16 - i * L.gap; q1[i].ty = L.mid; }
    for (i = 0; i < srv1.length; i++) { if (srv1[i]) { srv1[i].tx = L.s1x + L.bw / 2; srv1[i].ty = serverY(srv1.length, i); } }
    for (i = 0; i < q2.length; i++) { q2[i].tx = L.s2x - 16 - i * L.gap; q2[i].ty = L.mid; }
    for (i = 0; i < srv2.length; i++) { if (srv2[i]) { srv2[i].tx = L.s2x + L.bw / 2; srv2[i].ty = serverY(srv2.length, i); } }
    for (i = 0; i < jobs.length; i++) { if (jobs[i].st === 'done') { jobs[i].tx = W + 30; jobs[i].ty = L.mid; } }
  }

  function move(dt, snap) {
    var f = Math.min(1, dt * 9), keep = [];
    for (var i = 0; i < jobs.length; i++) {
      var j = jobs[i];
      if (snap) { j.x = j.tx; j.y = j.ty; } else { j.x += (j.tx - j.x) * f; j.y += (j.ty - j.y) * f; }
      if (!(j.st === 'done' && j.x > W + 14)) keep.push(j);
    }
    jobs = keep;
  }

  function readColors() {
    ['ink', 'muted', 'rule', 'pen', 'mark', 'sheet'].forEach(function (n) { colors[n] = TS.css(n); });
  }

  function station(x, count, title, sub) {
    ctx.lineWidth = 1.5;
    for (var k = 0; k < count; k++) {
      var y = serverY(count, k) - 19;
      ctx.beginPath(); ctx.rect(x, y, L.bw, 38);
      ctx.fillStyle = colors.sheet; ctx.fill();
      ctx.strokeStyle = colors.ink; ctx.stroke();
    }
    var bottom = L.mid + 24 + 19;
    ctx.textAlign = 'center';
    ctx.fillStyle = colors.ink; ctx.font = '600 14px Kanit, Arial, sans-serif';
    ctx.fillText(title, x + L.bw / 2, bottom + 22);
    ctx.fillStyle = colors.muted; ctx.font = '13px Sarabun, Arial, sans-serif';
    ctx.fillText(sub, x + L.bw / 2, bottom + 39);
  }

  function drawLine() {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = colors.muted; ctx.lineWidth = 1.5; ctx.setLineDash([3, 6]);
    ctx.beginPath(); ctx.moveTo(0, L.mid); ctx.lineTo(W, L.mid); ctx.stroke(); ctx.setLineDash([]);
    station(L.s1x, srv1.length, 'Stage 1', 'Log in, upload');
    station(L.s2x, srv2.length, 'Stage 2', 'Pay, print');
    for (var i = 0; i < jobs.length; i++) {
      var j = jobs[i];
      var serving = (j.st === 's1' && !j.blocked) || j.st === 's2';
      ctx.beginPath(); ctx.arc(j.x, j.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = j.st === 'done' ? colors.ink : (serving ? colors.pen : colors.mark);
      ctx.fill();
    }
  }

  function drawChart() {
    cctx.clearRect(0, 0, CW, CH);
    if (!history.length) return;
    var top = L.cap2 + 2, dx = CW / (KEEP - 1), x0 = CW - (history.length - 1) * dx;
    function y(n) { return CH - 2 - (n / top) * (CH - 8); }
    cctx.beginPath();
    cctx.moveTo(x0, CH);
    for (var i = 0; i < history.length; i++) cctx.lineTo(x0 + i * dx, y(history[i].n));
    cctx.lineTo(CW, CH); cctx.closePath();
    cctx.globalAlpha = 0.22; cctx.fillStyle = colors.mark; cctx.fill(); cctx.globalAlpha = 1;
    cctx.beginPath();
    for (i = 0; i < history.length; i++) {
      if (i === 0) cctx.moveTo(x0, y(history[0].n)); else cctx.lineTo(x0 + i * dx, y(history[i].n));
    }
    cctx.strokeStyle = colors.mark; cctx.lineWidth = 2.5; cctx.lineJoin = 'round'; cctx.stroke();
    // a dashed line marks each time the station count changed
    cctx.strokeStyle = colors.ink; cctx.lineWidth = 1.5; cctx.setLineDash([4, 4]);
    for (i = 0; i < history.length; i++) {
      if (history[i].mark) { cctx.beginPath(); cctx.moveTo(x0 + i * dx, 0); cctx.lineTo(x0 + i * dx, CH); cctx.stroke(); }
    }
    cctx.setLineDash([]);
  }

  function drawText() {
    var tick = Math.floor(clock / SAMPLE);
    if (tick === lastText) return;
    lastText = tick;
    out.q1.textContent = String(q1.length);
    out.q2.textContent = String(q2.length + blockedCount());
    out.rate.textContent = String(finished.length * 2);
  }

  function draw() {
    if (colorAge-- <= 0) { readColors(); colorAge = 60; }
    drawLine(); drawChart(); drawText();
  }

  function warm(seconds) {
    for (var i = 0; i < seconds * 20; i++) step(0.05);
    setTargets(); move(0, true); colorAge = 0; lastText = -1; draw();
  }

  /* ----- running ----- */

  var running = false, last = 0;
  function frame(ts) {
    if (!running) return;
    var dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
    step(dt); setTargets(); move(dt, false); draw();
    requestAnimationFrame(frame);
  }
  function start() { if (TS.reduced || running) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  function stop() { running = false; }

  btn.addEventListener('click', function () {
    if (srv2.length === 1) {
      srv2.push(null);
      btn.textContent = 'Remove the second station';
      btn.setAttribute('aria-pressed', 'true');
      title.textContent = 'One more station. Watch the line clear.';
    } else {
      var j = srv2.pop();
      if (j) { j.st = 'q2'; q2.unshift(j); }
      btn.textContent = 'Add a second station at stage 2';
      btn.setAttribute('aria-pressed', 'false');
      title.textContent = stuckTitle;
    }
    pendingMark = true;
    if (TS.reduced) warm(40);   // no animation, so jump ahead and show the new steady state
  });

  window.addEventListener('resize', function () { layout(); setTargets(); move(0, true); colorAge = 0; draw(); });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', function () { colorAge = 0; if (!running) draw(); });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { colorAge = 0; if (!running) draw(); });

  layout();
  warm(120);
  TS.whileVisible(line, start, stop);
})();
