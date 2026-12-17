/*
  Timetable planner stand-in. Each request is a rule. Classes that break a rule
  move to their first alternative slot that breaks no rule and overlaps nothing.
  The real project sent the request to a language model and looked up real module data.
  The modules here are made up.
*/
(function () {
  var root = document.getElementById('plan');
  if (!root) return;
  var log = document.getElementById('plan-log');
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  var FIRST = 9, LAST = 19;                      // the grid runs from 9 am to 7 pm

  // slot = [day index, start hour, end hour]
  var CLASSES = [
    { id: 'a-lec', name: 'Module A', kind: 'Lecture', slots: [[0, 10, 12]] },
    { id: 'b-lec', name: 'Module B', kind: 'Lecture', slots: [[1, 13, 15]] },
    { id: 'c-lec', name: 'Module C', kind: 'Lecture', slots: [[3, 10, 12]] },
    { id: 'd-lec', name: 'Module D', kind: 'Lecture', slots: [[2, 13, 15]] },
    { id: 'a-tut', name: 'Module A', kind: 'Tutorial', slots: [[2, 17, 18], [3, 14, 15], [1, 16, 17]] },
    { id: 'b-tut', name: 'Module B', kind: 'Tutorial', slots: [[1, 9, 10], [1, 16, 17], [3, 12, 13]] },
    { id: 'c-lab', name: 'Module C', kind: 'Lab', slots: [[4, 14, 17], [2, 9, 12], [0, 14, 17]] }
  ];

  // each rule returns true when a slot is allowed
  var RULES = {
    cca: function (s) { return !(s[0] === 2 && s[1] < 19 && s[2] > 17); },
    late: function (s) { return s[1] >= 10; },
    fri: function (s) { return s[0] !== 4; }
  };
  var active = {};

  function hour(h) { return (h > 12 ? h - 12 : h) + (h >= 12 ? ' pm' : ' am'); }
  function when(s) { return DAYS[s[0]] + ' ' + hour(s[1]); }
  function overlap(a, b) { return a[0] === b[0] && a[1] < b[2] && b[1] < a[2]; }
  function allowed(s) {
    for (var key in active) if (active[key] && !RULES[key](s)) return false;
    return true;
  }

  function solve() {
    var taken = [], plan = {}, notes = [];
    // classes with one slot cannot move, so place them first
    CLASSES.forEach(function (c) { if (c.slots.length === 1) { plan[c.id] = { slot: c.slots[0] }; taken.push(c.slots[0]); } });
    CLASSES.forEach(function (c) {
      if (c.slots.length === 1) return;
      var pick = null;
      for (var i = 0; i < c.slots.length && !pick; i++) {
        var s = c.slots[i], free = allowed(s);
        for (var t = 0; t < taken.length && free; t++) if (overlap(s, taken[t])) free = false;
        if (free) pick = s;
      }
      if (!pick) {
        plan[c.id] = { slot: c.slots[0], stuck: true };
        notes.push({ bad: true, text: 'No free slot for the ' + c.name + ' ' + c.kind.toLowerCase() + '. It stays at ' + when(c.slots[0]) + '.' });
      } else {
        plan[c.id] = { slot: pick, moved: pick !== c.slots[0] };
        if (pick !== c.slots[0]) notes.push({ text: 'Moved the ' + c.name + ' ' + c.kind.toLowerCase() + ' from ' + when(c.slots[0]) + ' to ' + when(pick) + '.' });
      }
      taken.push(plan[c.id].slot);
    });
    return { plan: plan, notes: notes };
  }

  /* ----- drawing ----- */

  var days = document.createElement('div'); days.className = 'plan-days';
  DAYS.forEach(function (d) { var s = document.createElement('span'); s.textContent = d; days.appendChild(s); });
  var hours = document.createElement('div'); hours.className = 'plan-hours';
  for (var h = FIRST; h < LAST; h++) { var sp = document.createElement('span'); sp.textContent = hour(h); hours.appendChild(sp); }
  var body = document.createElement('div'); body.className = 'plan-body';
  root.appendChild(days); root.appendChild(hours); root.appendChild(body);

  function place(el, s) {
    el.style.left = (s[0] * 20) + '%';
    el.style.top = ((s[1] - FIRST) * 10) + '%';
    el.style.height = ((s[2] - s[1]) * 10) + '%';
  }
  function block(name, kind) {
    var el = document.createElement('div');
    el.className = 'plan-block';
    // "Module A" is shortened to "A" on narrow screens by hiding the first word
    var words = name.split(' '), strong = document.createElement('strong');
    if (words.length > 1) {
      var long = document.createElement('span'); long.className = 'long'; long.textContent = words[0] + ' ';
      strong.appendChild(long);
    }
    strong.appendChild(document.createTextNode(words[words.length - 1]));
    el.appendChild(strong); el.appendChild(document.createTextNode(kind));
    body.appendChild(el);
    return el;
  }

  var els = {};
  CLASSES.forEach(function (c) { els[c.id] = block(c.name, c.kind); });
  var own = block('CCA', 'Your time');
  own.className = 'plan-block own';
  place(own, [2, 17, 19]);

  function render() {
    var result = solve();
    CLASSES.forEach(function (c) {
      var p = result.plan[c.id];
      els[c.id].className = 'plan-block' + (p.moved ? ' moved' : '') + (p.stuck ? ' stuck' : '');
      place(els[c.id], p.slot);
    });
    own.hidden = !active.cca;
    TS.clear(log);
    var any = active.cca || active.late || active.fri;
    var notes = result.notes;
    if (!notes.length) notes = [{ plain: true, text: any ? 'Nothing clashes with that. No changes needed.' : 'Pick a request above and the timetable replans itself.' }];
    notes.forEach(function (n) {
      var li = document.createElement('li');
      li.textContent = n.text;
      if (n.plain) li.className = 'plain';
      if (n.bad) li.className = 'bad';
      log.appendChild(li);
    });
  }

  document.getElementById('plan-reqs').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var key = b.getAttribute('data-req');
    active[key] = !active[key];
    b.setAttribute('aria-pressed', String(!!active[key]));
    render();
  });
  render();
})();
