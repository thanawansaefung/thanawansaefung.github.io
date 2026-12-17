/*
  Packing model. Items are placed one at a time into a 10 x 6 x 6 container.
  Rule: try every floor position and both rotations, and take the lowest spot
  that leaves the smallest gap underneath. Items that fit nowhere are left out.
  This is a simplified rule written for this page. It is not the py3dbp algorithm.
*/
(function () {
  var svg = document.getElementById('pack-svg');
  if (!svg) return;
  var out = {
    count: document.getElementById('pack-count'),
    fill: document.getElementById('pack-fill'),
    left: document.getElementById('pack-left')
  };
  var sortBox = document.getElementById('pack-sort');

  var W = 10, D = 6, H = 6;                      // container size in grid units
  var S = 20, CX = S * Math.cos(Math.PI / 6), CY = S / 2;
  var OX = D * CX + 20, OY = H * S + 10;

  function makeItems(seed) {
    var rand = TS.rng(seed), items = [];
    var n = 16 + Math.floor(rand() * 4);
    for (var i = 0; i < n; i++) {
      items.push({ id: i, w: 2 + Math.floor(rand() * 4), d: 2 + Math.floor(rand() * 3), h: 1 + Math.floor(rand() * 3) });
    }
    return items;
  }

  function pack(items, biggestFirst) {
    var order = items.slice();
    if (biggestFirst) order.sort(function (a, b) { return b.w * b.d * b.h - a.w * a.d * a.h; });
    var hm = [], x, y;                           // height of the stack at each floor cell
    for (x = 0; x < W; x++) { hm.push([]); for (y = 0; y < D; y++) hm[x].push(0); }
    var placed = [], leftOut = 0, used = 0;

    order.forEach(function (it) {
      var best = null;
      [[it.w, it.d], [it.d, it.w]].forEach(function (o) {
        var w = o[0], d = o[1];
        for (var px = 0; px + w <= W; px++) {
          for (var py = 0; py + d <= D; py++) {
            var z = 0, i, j, gap = 0;
            for (i = 0; i < w; i++) for (j = 0; j < d; j++) z = Math.max(z, hm[px + i][py + j]);
            if (z + it.h > H) continue;
            for (i = 0; i < w; i++) for (j = 0; j < d; j++) gap += z - hm[px + i][py + j];
            var score = z * 1e6 + gap * 1e3 + py * 10 + px;
            if (!best || score < best.score) best = { score: score, x: px, y: py, z: z, w: w, d: d, h: it.h, id: it.id };
          }
        }
      });
      if (!best) { leftOut++; return; }
      for (var i = 0; i < best.w; i++) for (var j = 0; j < best.d; j++) hm[best.x + i][best.y + j] = best.z + best.h;
      best.step = placed.length;
      placed.push(best);
      used += best.w * best.d * best.h;
    });
    return { placed: placed, leftOut: leftOut, fill: used / (W * D * H) };
  }

  /* ----- drawing ----- */

  function pt(x, y, z) { return (OX + (x - y) * CX).toFixed(1) + ',' + (OY + (x + y) * CY - z * S).toFixed(1); }
  function poly(points, cls, parent) { return TS.svg('polygon', { points: points.join(' '), 'class': cls }, parent); }

  // Work out a drawing order so nearer boxes are drawn over the ones behind them.
  function drawOrder(boxes) {
    function behind(a, b) { return a.x + a.w <= b.x || a.y + a.d <= b.y || a.z + a.h <= b.z; }
    var n = boxes.length, after = [], waiting = [], i, j, order = [], done = [];
    for (i = 0; i < n; i++) { after.push([]); waiting.push(0); done.push(false); }
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
      if (i !== j && behind(boxes[i], boxes[j]) && !behind(boxes[j], boxes[i])) { after[i].push(j); waiting[j]++; }
    }
    for (var round = 0; round < n; round++) {
      var pick = -1;
      for (i = 0; i < n; i++) if (!done[i] && waiting[i] === 0) { pick = i; break; }
      if (pick < 0) for (i = 0; i < n; i++) if (!done[i]) { pick = i; break; }
      done[pick] = true; order.push(boxes[pick]);
      after[pick].forEach(function (k) { waiting[k]--; });
    }
    return order;
  }

  function draw(result) {
    TS.clear(svg);
    poly([pt(0, 0, 0), pt(W, 0, 0), pt(W, D, 0), pt(0, D, 0)], 'floor', svg);
    poly([pt(0, 0, 0), pt(W, 0, 0), pt(W, 0, H), pt(0, 0, H)], 'frame', svg);
    poly([pt(0, 0, 0), pt(0, D, 0), pt(0, D, H), pt(0, 0, H)], 'frame', svg);
    drawOrder(result.placed).forEach(function (b) {
      var g = TS.svg('g', { 'class': 'box c' + (b.id % 3), style: 'animation-delay:' + (b.step * 55) + 'ms' }, svg);
      var x = b.x, y = b.y, z = b.z, w = b.w, d = b.d, h = b.h;
      poly([pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)], 'left', g);
      poly([pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x + w, y, z + h)], 'right', g);
      poly([pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)], 'top', g);
    });
    poly([pt(W, 0, 0), pt(W, D, 0), pt(W, D, H), pt(W, 0, H)], 'frame', svg);
    poly([pt(0, D, 0), pt(W, D, 0), pt(W, D, H), pt(0, D, H)], 'frame', svg);
    out.count.textContent = result.placed.length + ' of ' + (result.placed.length + result.leftOut);
    out.fill.textContent = Math.round(result.fill * 100) + '%';
    out.left.textContent = String(result.leftOut);
  }

  /* ----- controls ----- */

  // Start with a set of items where the packing order clearly matters.
  var seed = 1;
  for (; seed < 200; seed++) {
    var trial = makeItems(seed);
    if (pack(trial, true).fill - pack(trial, false).fill >= 0.06) break;
  }
  var items = makeItems(seed);

  function run() { draw(pack(items, sortBox.checked)); }
  sortBox.addEventListener('change', run);
  document.getElementById('pack-new').addEventListener('click', function () {
    seed++; items = makeItems(seed); run();
  });
  run();
})();
