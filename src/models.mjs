// The HTML for each working model. The behaviour is in src/assets/js/<name>.js.

const g = (inner) =>
  `<svg viewBox="0 0 72 48" width="72" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

// Small drawings shown next to each project on the home page.
export const glyphs = {
  orders: g(
    `<path d="M8 8v32"/><rect x="8" y="12" width="12" height="9" fill="currentColor"/><rect x="8" y="27" width="52" height="9" fill="currentColor"/>`
  ),
  packing: g(
    `<path d="M36 6 14 17v18l22 11 22-11V17z"/><path d="M14 17l22 11 22-11M36 28v18"/><path d="M25 22.5 47 11.5M25 22.5v18" stroke-width="1.5"/>`
  ),
  scanner: g(
    `<path d="M8 14V8h8M56 8h8v6M64 34v6h-8M16 40H8v-6"/><path d="M18 20h36M18 28h22" stroke-width="3"/>`
  ),
  planner: g(
    `<rect x="8" y="6" width="56" height="36"/><path d="M8 16h56M22 6v36M36 6v36M50 6v36" stroke-width="1.2"/><rect x="24" y="19" width="10" height="9" fill="currentColor"/><rect x="52" y="27" width="10" height="12" fill="currentColor"/>`
  ),
  fitting: g(
    `<path d="M8 42h58"/><path d="M12 42V30h8v12M20 42V16h8v26M28 42V22h8v20M36 42V30h8v12M44 42v-6h8v6" stroke-width="1.5"/><path d="M10 38C18 4 28 8 36 24s16 15 28 16"/>`
  ),
  replications: g(
    `<path d="M10 16h52M10 11v10M62 11v10"/><circle cx="24" cy="16" r="2.5" fill="currentColor"/><circle cx="38" cy="16" r="2.5" fill="currentColor"/><circle cx="47" cy="16" r="2.5" fill="currentColor"/><path d="M28 34h14M28 29v10M42 29v10"/><circle cx="35" cy="34" r="2.5" fill="currentColor"/>`
  ),
};

export const models = {
  /* Home page hero: a two-stage queue you can fix */
  flow: (hero) => `      <figure class="model flow" aria-labelledby="flow-title">
        <div class="model-top">
          <h2 id="flow-title">${hero.modelTitle}</h2>
          <button class="btn btn-primary" id="flow-toggle" type="button" aria-pressed="false">Add a second station at stage 2</button>
        </div>
        <div class="sheet">
          <canvas id="flow-line" role="img" aria-label="Dots move through two service stages. A line builds up in front of stage 2."></canvas>
        </div>
        <div class="flow-under">
          <dl class="readout">
            <div><dt>Waiting at stage 1</dt><dd id="flow-q1">0</dd></div>
            <div><dt>Waiting at stage 2</dt><dd id="flow-q2">0</dd></div>
            <div><dt>Finished per minute</dt><dd id="flow-rate">0</dd></div>
          </dl>
          <div class="flow-chart">
            <p id="flow-chart-label">Waiting at stage 2 over the last minute</p>
            <canvas id="flow-chart" role="img" aria-labelledby="flow-chart-label"></canvas>
          </div>
        </div>
        <figcaption class="model-note">
          <span class="key"><i style="--c: var(--mark)"></i>Waiting</span>
          <span class="key"><i style="--c: var(--pen)"></i>Being served</span>
          <span class="key"><i style="--c: var(--ink)"></i>Finished</span>
          <span class="note-text">${hero.modelNote}</span>
        </figcaption>
      </figure>`,

  orders: () => `    <figure class="model" aria-labelledby="m-title">
      <div class="model-top">
        <h2 id="m-title">Purchase orders before and after the training</h2>
        <div class="seg" id="orders-unit" role="group" aria-label="Unit">
          <button type="button" data-unit="fortnight" aria-pressed="true">Per fortnight</button>
          <button type="button" data-unit="week" aria-pressed="false">Per week</button>
        </div>
      </div>
      <div class="sheet pad">
        <svg id="orders-svg" viewBox="0 0 560 210" role="img" aria-label="Bar chart of purchase orders before and after the training."></svg>
      </div>
      <figcaption class="model-note"><span class="note-text" id="orders-note">The lighter end of each bar shows the range.</span></figcaption>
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
        <p id="scan-say">Raw frame. The carton is moving and the text is blurred.</p>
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
      <figcaption class="model-note"><span class="note-text">Each dot is the average wait from one simulated 8-hour day of a two-stage queue, after a 1-hour warm-up. The bar is the 95% confidence interval. It narrows as you add replications. The inputs are made up and are not project data.</span></figcaption>
    </figure>`,
};
