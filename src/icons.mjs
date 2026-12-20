// Small animated line drawings, one per project, shown in the project list on the home page.
// Shared style. 56 x 56 grid, 1.5 stroke in ink, one green accent.
// The markup is the resting frame, which is also the last frame of the animation, so the icons
// read the same with JavaScript off or with reduced motion. The motion is in site.css (".ico").

const wrap = (name, inner) =>
  `<svg class="ico ico-${name}" viewBox="0 0 56 56" width="56" height="56" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

// Isometric point for the packing drawing. x and y run along the floor, z goes up.
const iso = (x, y, z) => `${(28 + (x - y) * 4).toFixed(1)},${(50 - (x + y) * 2 - z * 4.4).toFixed(1)}`;
function isoBox(x0, x1, y0, y1, z0, z1, cls, i) {
  const left = [iso(x0, y1, z0), iso(x0, y0, z0), iso(x0, y0, z1), iso(x0, y1, z1)];
  const right = [iso(x0, y0, z0), iso(x1, y0, z0), iso(x1, y0, z1), iso(x0, y0, z1)];
  const top = [iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)];
  return `<g class="a-drop ${cls}" style="--i:${i}"><polygon class="f-l" points="${left.join(" ")}"/><polygon class="f-r" points="${right.join(" ")}"/><polygon class="f-t" points="${top.join(" ")}"/></g>`;
}

// Real multiples from content.mjs, scaled so 49x is 34 units tall.
const MULTS = [1.1, 1.2, 5.1, 2.4, 30.7, 49];

export const icons = {
  // A patent sheet with its inventors linked as one team. On hover each inventor is counted in turn,
  // the way team size is measured. Nothing is added or taken away, so it suggests no finding.
  teams: wrap(
    "teams",
    `<path d="M9 5h21l8 8v26H9z" fill="#fff"/><path d="M30 5v8h8"/>` +
      `<path class="soft" d="M14 17h12M14 22h18M14 27h14"/>` +
      `<path d="M30 39 45 33M45 33l2 14M47 47 33 50M33 50l-3-11M30 39l17 8"/>` +
      [[30, 39], [45, 33], [47, 47], [33, 50]].map(([x, y], i) =>
        `<circle class="a-count${i === 1 ? " ac-fill" : ""}" style="--i:${i}" cx="${x}" cy="${y}" r="3.8" fill="#fff"${i === 1 ? ' stroke="#0A6B4E"' : ""}/>`).join("")
  ),

  // Patient path. Arrive, triage, treat, then a dashed last step that is not designed yet.
  flow: wrap(
    "flow",
    `<path d="M9 40 20 18 36 34"/><path class="dash-open" d="M36 34 47 15"/>` +
      `<circle cx="9" cy="40" r="4.5" fill="#fff"/><circle cx="20" cy="18" r="4.5" fill="#fff"/><circle cx="36" cy="34" r="4.5" fill="#fff"/>` +
      `<circle class="dash-open" cx="47" cy="15" r="4.5" fill="#fff"/>` +
      `<circle class="ac-fill a-flow" cx="36" cy="34" r="2.8" stroke="none"/>`
  ),

  // Upload, pay, print. The queue waits at the upload station, which is the bottleneck.
  queue: wrap(
    "queue",
    `<path d="M2 45h52" class="soft"/>` +
      `<g class="a-queue"><circle cx="3.5" cy="32" r="2.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="32" r="2.2" fill="currentColor" stroke="none"/><circle cx="13.5" cy="32" r="2.2" fill="currentColor" stroke="none"/><circle cx="18.5" cy="32" r="2.2" fill="currentColor" stroke="none"/></g>` +
      `<rect class="ac" x="22.5" y="18" width="12.5" height="23" rx="1.5" fill="#E2F0EA" stroke-width="2"/>` +
      `<rect x="38.5" y="22" width="6" height="19" rx="1"/><rect x="47.5" y="22" width="6" height="19" rx="1"/>` +
      `<circle class="a-pass" cx="28.75" cy="32" r="2" fill="currentColor" stroke="none"/>`
  ),

  // Six bars with the real margin multiples. The last one is green.
  bars: wrap(
    "bars",
    `<path d="M5 47h46"/>` +
      MULTS.map((m, i) => {
        const h = Math.max(1.6, (m / 49) * 34);
        const x = 8 + i * 7;
        return `<rect class="a-grow${i === 5 ? " ac-fill" : " ink-fill"}" style="--i:${i}" x="${x}" y="${(46.25 - h).toFixed(2)}" width="4.5" height="${h.toFixed(2)}" stroke="none"/>`;
      }).join("")
  ),

  // A 3 by 3 timetable. A class that clashed has moved to a free slot.
  grid: wrap(
    "grid",
    `<rect x="8" y="8" width="40" height="40" rx="1"/><path class="soft" d="M21.3 8v40M34.7 8v40M8 21.3h40M8 34.7h40"/>` +
      `<rect x="9.5" y="9.5" width="10.3" height="10.3" fill="currentColor" stroke="none" opacity="0.18"/>` +
      `<rect x="22.8" y="22.8" width="10.4" height="10.4" fill="#fff"/>` +
      `<g class="a-hatch"><path d="M23 28.5 28.5 23M23 33 33 23M28 33 33 28"/></g>` +
      `<rect class="ac a-slide" x="36.2" y="22.8" width="10.3" height="10.4" fill="#fff"/>`
  ),

  // A container with three boxes packed in, dropped in packing order.
  boxes: wrap(
    "boxes",
    `<path class="soft dash" d="M8 40 28 30 48 40M28 30V8"/>` +
      isoBox(2.5, 5, 2.5, 5, 0, 2, "box-ink", 0) +
      isoBox(0, 2.5, 2.5, 5, 0, 3, "box-ink", 1) +
      isoBox(2.5, 5, 0, 2.5, 0, 1.6, "box-ac", 2) +
      `<path class="soft" d="M8 18 28 8 48 18 28 28zM8 18v22l20 10 20-10V18M28 28v22"/>`
  ),

  // A label with no barcode inside a scanner frame. The scan line has passed and the text is sharp.
  scan: wrap(
    "scan",
    `<path d="M7 16v-6h6M43 10h6v6M49 40v6h-6M13 46H7v-6"/>` +
      `<rect x="13" y="19" width="30" height="18" rx="1"/>` +
      [
        "M18 24v8",
        "M22 24h4v4h-4v4h4",
        "M30 24v4h4M34 24v8",
        "M38 24h-2v8h2",
      ].map((d, i) => `<path class="a-blur" style="--i:${i}" d="${d}" stroke-width="4" opacity="0"/><path class="a-sharp" style="--i:${i}" d="${d}"/>`).join("") +
      `<path class="ac a-scan" d="M46 14v28"/>`
  ),
};
