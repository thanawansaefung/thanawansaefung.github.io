/*
  Batch number scanner walk-through. Four steps, switched with the buttons.
  The look of each step is in the stylesheet (.scan[data-stage="..."]).
  Nothing is really scanned here. The batch number is made up.
*/
(function () {
  var view = document.getElementById('scan');
  if (!view) return;
  var code = document.getElementById('scan-code');
  var say = document.getElementById('scan-say');
  var out = document.getElementById('scan-out');
  var text = code.textContent;
  var timer = null;

  var STEPS = [
    'Raw frame. The carton is moving and the text is blurred.',
    'Stabilize. The frame is steadied.',
    'Enhance. The text is made clearer.',
    'Read. The OCR engine reads each character.'
  ];

  // one span per character, so each can get its own box in the last step
  TS.clear(code);
  text.split('').forEach(function (ch) {
    var s = document.createElement('span');
    s.textContent = ch;
    code.appendChild(s);
  });

  function show(stage) {
    stage = Number(stage);
    view.setAttribute('data-stage', String(stage));
    say.textContent = STEPS[stage];
    clearInterval(timer);
    if (stage < 3) { out.textContent = 'not yet'; return; }
    if (TS.reduced) { out.textContent = text; return; }
    var n = 0;
    out.textContent = '';
    timer = setInterval(function () {
      n++;
      out.textContent = text.slice(0, n);
      if (n >= text.length) clearInterval(timer);
    }, 90);
  }

  TS.pickOne(document.getElementById('scan-steps'), 'data-stage', show);
})();
