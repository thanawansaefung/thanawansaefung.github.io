// The HTML for each working model. The behaviour is in src/assets/js/<name>.js.

import { margin, projects } from "./content.mjs";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/*
  Margin multiples chart, drawn on the server so it shows in full without JavaScript.
  Linear axis from 0 to 50x. margin.js grows the bars once when the chart comes into view
  and adds the tooltips. Reduced motion shows the final frame straight away.
*/
export function marginChart(id) {
  const X0 = 44, X1 = 516, Y0 = 34, Y1 = 262, MAX = 50;
  const n = margin.months.length, bw = (X1 - X0) / n, w = 42;
  const y = (v) => Y1 - (v / MAX) * (Y1 - Y0);
  const cx = (i) => X0 + bw * (i + 0.5);
  const parts = [];

  for (let t = 0; t <= MAX; t += 10) {
    parts.push(`<path class="m-grid" d="M${X0} ${y(t)}H${X1}"/>`);
    parts.push(`<text class="m-yt" x="${X0 - 8}" y="${y(t) + 4.5}" text-anchor="end">${t === 0 ? "0" : t + "x"}</text>`);
  }
  parts.push(`<path class="m-ref" d="M${X0} ${y(1).toFixed(2)}H${X1}"/>`);
  parts.push(`<text class="m-reft" x="${X1 + 6}" y="${(y(1) + 4).toFixed(2)}">1x</text>`);

  margin.months.forEach((m, i) => {
    const top = y(m.value), h = Y1 - top, x = cx(i) - w / 2;
    const say = `${m.full}, ${m.floor ? "at least " : ""}${m.value} times the average month before I joined, ${m.phase}`;
    const tip = `${m.full} · ${m.label} · ${m.phase}`;
    const cap = m.floor
      ? `<path class="m-cap" d="M${x + 0.75} ${top.toFixed(2)}V${(top - 10).toFixed(2)}H${(x + w - 0.75).toFixed(2)}V${top.toFixed(2)}"/>`
      : "";
    parts.push(`<g class="m-bar${m.floor ? " is-last" : ""}" tabindex="0" role="img" aria-label="${esc(say)}" data-tip="${esc(tip)}" style="--i:${i}">` +
      `<title>${esc(tip)}</title>` +
      `<rect class="m-hit" x="${(cx(i) - bw / 2 + 3).toFixed(2)}" y="${Y0 - 26}" width="${(bw - 6).toFixed(2)}" height="${Y1 - Y0 + 40}" rx="3"/>` +
      `<rect class="m-fill" x="${x.toFixed(2)}" y="${top.toFixed(2)}" width="${w}" height="${h.toFixed(2)}"/>` + cap +
      `<text class="m-val" x="${cx(i).toFixed(2)}" y="${(top - (m.floor ? 16 : 8)).toFixed(2)}" text-anchor="middle">${esc(m.label)}</text>` +
      `</g>`);
    parts.push(`<text class="m-mon" x="${cx(i).toFixed(2)}" y="${Y1 + 24}" text-anchor="middle">${esc(m.short)}</text>`);
  });
  parts.push(`<path class="m-axis" d="M${X0} ${Y1}H${X1}"/>`);

  margin.phases.forEach((ph) => {
    const a = X0 + bw * ph.from + 8, b = X0 + bw * (ph.to + 1) - 8;
    parts.push(`<path class="m-phase-line" d="M${a.toFixed(2)} ${Y1 + 34}v7H${b.toFixed(2)}v-7"/>`);
    parts.push(`<text class="m-phase" x="${((a + b) / 2).toFixed(2)}" y="${Y1 + 62}" text-anchor="middle">${esc(ph.label)}</text>`);
  });

  const rows = margin.months
    .map((m) => `<tr><th scope="row">${esc(m.full)}</th><td>${esc(m.label)}</td><td>${esc(m.phase)}</td></tr>`)
    .join("");

  return `<div class="mchart" id="${id}" data-anim="wait">
            <svg class="mchart-svg" viewBox="0 0 560 340" role="group" aria-label="Bar chart of monthly margin for the Thailand region as a multiple of the average month before I joined. The same numbers are in the table that follows.">
              ${parts.join("\n              ")}
            </svg>
            <div class="mtip" aria-hidden="true" hidden></div>
            <div class="sr-only"><table>
              <caption>${esc(margin.title)}. ${esc(margin.sub)}.</caption>
              <thead><tr><th scope="col">Month</th><th scope="col">Multiple</th><th scope="col">Role</th></tr></thead>
              <tbody>${rows}</tbody>
            </table></div>
          </div>`;
}


export const models = {
  margin: () => `    <figure class="model" aria-labelledby="m-title">
      <div class="model-top">
        <div>
          <h2 id="m-title">${esc(margin.title)}</h2>
          <p class="model-sub">${esc(margin.sub)}</p>
        </div>
      </div>
      <div class="sheet pad">
        ${marginChart("m-case")}
      </div>
      <figcaption class="model-note"><span class="note-text">${esc(margin.note)} Point at a bar or tab to it to see the month and my role.</span></figcaption>
    </figure>`,

  study: () => `    <figure class="model study" aria-labelledby="m-title">
      <div class="model-top">
        <div>
          <h2 id="m-title">Progress</h2>
          <p class="model-sub">Five steps from research design to results</p>
        </div>
      </div>
      <ol class="flow">
        <li class="flow-item is-done">
          <div class="flow-top"><span class="flow-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 13l2 2 4-4"/></svg></span><span class="flow-status s-done">Done</span></div>
          <h3><span class="flow-n">1</span> Research design</h3>
          <p>Question, hypotheses and method set.</p>
        </li>
        <li class="flow-item is-now">
          <div class="flow-top"><span class="flow-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6"/><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/></svg></span><span class="flow-status s-now">In progress</span></div>
          <h3><span class="flow-n">2</span> Patent dataset</h3>
          <p>IT patents from US-listed firms, 2017 to 2024. Team size is inventors per patent.</p>
        </li>
        <li class="flow-item is-now">
          <div class="flow-top"><span class="flow-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17a8 8 0 0 1 16 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.3"/></svg></span><span class="flow-status s-now">In progress</span></div>
          <h3><span class="flow-n">3</span> AI exposure scores</h3>
          <p>Abstracts matched to task-level AI ratings. Field scores fixed from 2017 to 2021.</p>
        </li>
        <li class="flow-item is-next">
          <div class="flow-top"><span class="flow-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><rect x="5" y="9" width="4" height="11" rx="0.5"/><rect x="15" y="13" width="4" height="7" rx="0.5"/><path d="M12 5v15" stroke-dasharray="1.5 2.5"/></svg></span><span class="flow-status s-next">Next semester</span></div>
          <h3><span class="flow-n">4</span> Before and after 2023</h3>
          <p>Team size in high and low exposure fields, compared.</p>
        </li>
        <li class="flow-item is-next">
          <div class="flow-top"><span class="flow-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg></span><span class="flow-status s-next">Next semester</span></div>
          <h3><span class="flow-n">5</span> Robustness checks</h3>
          <p>Event study, log and Poisson models, moderators.</p>
        </li>
      </ol>
      <figcaption class="model-note"><span class="note-text">Steps marked in progress or next semester have no results yet.</span></figcaption>
    </figure>`,

  packing: () => `    <figure class="model" aria-labelledby="m-title">
      <div class="model-top">
        <h2 id="m-title">Pack a container. Try both orders and compare.</h2>
        <div class="controls">
          <label class="check"><input type="checkbox" id="pack-sort"> Pack the biggest items first</label>
          <button class="btn btn-primary" id="pack-new" type="button">Pack a new set of items</button>
        </div>
      </div>
      <div class="sheet pad two">
        <svg id="pack-svg" viewBox="0 0 317 300" role="img" aria-label="Boxes of different sizes packed inside a container outline."></svg>
        <dl class="readout stack">
          <div><dt>Items packed</dt><dd id="pack-count">0</dd></div>
          <div><dt>Volume used</dt><dd id="pack-fill">0%</dd></div>
          <div><dt>Did not fit</dt><dd id="pack-left">0</dd></div>
        </dl>
      </div>
      <figcaption class="model-note"><span class="note-text">A simplified packing rule written for this page. The app itself used the py3dbp library and a Three.js view.</span></figcaption>
    </figure>`,

  scanner: () => `    <figure class="model" aria-labelledby="m-title">
      <div class="model-top">
        <h2 id="m-title">From a blurred video frame to a batch number</h2>
        <div class="seg" id="scan-steps" role="group" aria-label="Pipeline step">
          <button type="button" data-stage="0" aria-pressed="true">Raw frame</button>
          <button type="button" data-stage="1" aria-pressed="false">Stabilize</button>
          <button type="button" data-stage="2" aria-pressed="false">Enhance</button>
          <button type="button" data-stage="3" aria-pressed="false">Read</button>
        </div>
      </div>
      <div class="sheet scan" id="scan" data-stage="0">
        <div class="scan-view">
          <div class="scan-carton">
            <div class="scan-label">
              <span class="scan-small">Batch no.</span>
              <span class="scan-code" id="scan-code">B7Q4-2291</span>
              <span class="scan-bars" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>
      <div class="readout-line" aria-live="polite">
        <p id="scan-say">Raw frame. The item is moving and the text is blurred.</p>
        <p class="scan-out">Batch number read <output id="scan-out">not yet</output></p>
      </div>
      <figcaption class="model-note"><span class="note-text">An illustration of the idea. It does not run the real pipeline and the batch number is made up.</span></figcaption>
    </figure>`,

  planner: () => `    <figure class="model" aria-labelledby="m-title">
      <div class="model-top">
        <h2 id="m-title">Tell the planner what you need</h2>
        <div class="chips" id="plan-reqs" role="group" aria-label="Requests">
          <button type="button" class="chip" data-req="cca" aria-pressed="false">I have CCA from 5 to 7 pm on Wednesday</button>
          <button type="button" class="chip" data-req="late" aria-pressed="false">No classes before 10 am</button>
          <button type="button" class="chip" data-req="fri" aria-pressed="false">Keep Friday free</button>
        </div>
      </div>
      <div class="sheet pad">
        <div class="plan" id="plan"></div>
      </div>
      <ul class="plan-log" id="plan-log" aria-live="polite"></ul>
      <figcaption class="model-note"><span class="note-text">The real planner sent each request to Claude 3.5 Sonnet through AWS Bedrock and looked up real module data. This page uses a small rule-based stand-in and made-up modules.</span></figcaption>
    </figure>`,

  fitting: () => `    <figure class="model" aria-labelledby="m-title">
      <div class="model-top">
        <h2 id="m-title">Input analysis. Which curve fits the data?</h2>
        <div class="controls">
          <div class="seg" id="fit-pick" role="group" aria-label="Distribution to fit">
            <button type="button" data-dist="exponential" aria-pressed="true">Exponential</button>
            <button type="button" data-dist="normal" aria-pressed="false">Normal</button>
            <button type="button" data-dist="lognormal" aria-pressed="false">Lognormal</button>
          </div>
          <button class="btn btn-quiet" id="fit-new" type="button">Draw a new sample</button>
        </div>
      </div>
      <div class="sheet pad">
        <svg id="fit-svg" viewBox="0 0 560 260" role="img" aria-label="Histogram of sample service times with a fitted curve."></svg>
      </div>
      <table class="fit-table">
        <thead><tr><th scope="col">Fitted curve</th><th scope="col">K-S distance</th><th scope="col"></th></tr></thead>
        <tbody id="fit-rows"></tbody>
      </table>
      <figcaption class="model-note"><span class="note-text">The data is made up and is not hospital data. Each sample has 150 service times. The K-S distance is the largest gap between the data and the fitted curve. Smaller is closer.</span></figcaption>
    </figure>`,

  replications: () => `    <figure class="model" aria-labelledby="m-title">
      <div class="model-top">
        <h2 id="m-title">Output analysis. One run is not an answer.</h2>
        <div class="controls">
          <button class="btn btn-primary" id="rep-more" type="button">Run 5 more replications</button>
          <button class="btn btn-quiet" id="rep-reset" type="button">Start over</button>
        </div>
      </div>
      <div class="sheet pad">
        <svg id="rep-svg" viewBox="0 0 560 230" role="img" aria-label="Average wait from each replication for two scenarios, with 95% confidence intervals."></svg>
      </div>
      <dl class="readout">
        <div><dt>Replications</dt><dd id="rep-n">0</dd></div>
        <div><dt>One station at stage 2</dt><dd id="rep-a">0</dd></div>
        <div><dt>Two stations at stage 2</dt><dd id="rep-b">0</dd></div>
      </dl>
      <figcaption class="model-note"><span class="note-text">Each dot is the average wait from one simulated 12-hour day of a two-stage queue, after a 1-hour warm-up. The bar is the 95% confidence interval. It narrows as you add replications. The inputs are made up and are not project data.</span></figcaption>
    </figure>`,
};
