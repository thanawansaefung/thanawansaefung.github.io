/*
  Purchase orders before and after the training, shown per fortnight or per week.
  The figures are from the project. Before: 1 to 2 per fortnight. After: 5 to 6 per week.
*/
(function () {
  var svg = document.getElementById('orders-svg');
  if (!svg) return;
  var note = document.getElementById('orders-note');

  var UNITS = {
    fortnight: {
      max: 12, ticks: [0, 3, 6, 9, 12], axis: 'Purchase orders per fortnight',
      before: [1, 2], after: [10, 12],
      note: 'The lighter end of each bar shows the range. 5 to 6 per week is the same as 10 to 12 per fortnight.'
    },
    week: {
      max: 6, ticks: [0, 1.5, 3, 4.5, 6], axis: 'Purchase orders per week',
      before: [0.5, 1], after: [5, 6],
      note: 'The lighter end of each bar shows the range. 1 to 2 per fortnight is the same as 0.5 to 1 per week.'
    }
  };
  var X0 = 16, SPAN = 500;

  function row(u, label, range, y, inside) {
    var x = function (v) { return X0 + (v / u.max) * SPAN; };
    TS.svg('text', { x: X0, y: y, 'class': 'chart-strong' }, svg, label);
    TS.svg('rect', { x: X0, y: y + 10, width: x(range[0]) - X0, height: 34, 'class': 'bar-solid' }, svg);
    TS.svg('rect', { x: x(range[0]), y: y + 10, width: x(range[1]) - x(range[0]), height: 34, 'class': 'bar-range' }, svg);
    var text = range[0] + ' to ' + range[1];
    if (inside) {
      TS.svg('text', { x: x(range[0]) - 10, y: y + 33, 'class': 'chart-strong', 'text-anchor': 'end', style: 'fill: var(--on-pen)' }, svg, text);
    } else {
      TS.svg('text', { x: x(range[1]) + 10, y: y + 33, 'class': 'chart-strong' }, svg, text);
    }
  }

  function draw(unit) {
    var u = UNITS[unit];
    TS.clear(svg);
    row(u, 'Before the training', u.before, 22, false);
    row(u, 'After the training', u.after, 92, true);
    TS.svg('path', { d: 'M' + X0 + ' 152H' + (X0 + SPAN), 'class': 'chart-rule' }, svg);
    u.ticks.forEach(function (t) {
      var x = X0 + (t / u.max) * SPAN;
      TS.svg('path', { d: 'M' + x + ' 152v6', 'class': 'chart-rule' }, svg);
      TS.svg('text', { x: x, y: 174, 'class': 'chart-axis', 'text-anchor': 'middle' }, svg, String(t));
    });
    TS.svg('text', { x: X0, y: 200, 'class': 'chart-axis' }, svg, u.axis);
    svg.setAttribute('aria-label', 'Bar chart. Before the training there were ' + u.before.join(' to ') +
      ' purchase orders. After the training there were ' + u.after.join(' to ') + '. ' + u.axis + '.');
    note.textContent = u.note;
  }

  TS.pickOne(document.getElementById('orders-unit'), 'data-unit', draw);
  draw('fortnight');
})();
