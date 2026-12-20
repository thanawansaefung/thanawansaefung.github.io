# Thanawan Saefung

This is the code for my portfolio site at https://thanawansaefung.github.io

I'm a final-year Industrial Systems Engineering student at NUS with a diploma in Computer Engineering. The home page opens with a chart of how the monthly margin for the Thailand region grew while I worked at SourceSage. Below it are seven projects, led by my dissertation, from my internships, a hackathon and my coursework, newest first. Each project page has a small model you can run, like a container packing rule and a distribution fitting tool.

## How it's built

Plain HTML, CSS and JavaScript with no framework. All the text lives in `src/content.mjs`. A short Node script, `build.mjs`, turns it into the pages in `docs/`, which GitHub Pages serves.

```
src/content.mjs     all the text on the site, the project order and the margin multiples
src/templates.mjs   page layouts
src/models.mjs      markup for the interactive models and the margin chart
src/icons.mjs       the small animated drawing for each project
src/assets/css/     styles, including the chart and icon motion
src/assets/js/      margin.js (chart), icons.js (icons on touch screens), one file per model.
                    The dissertation page has a static study diagram with no script
src/assets/         also fonts and images
docs/               the built site
```

To run it locally you need Node.js 18 or newer. There is nothing to install.

```
node build.mjs --serve
```

Then open http://localhost:4173

## Motion

The margin chart grows once when it comes into view. Each project icon plays once on hover or keyboard focus, and on phones when its row scrolls into view. Every animation ends on the same frame the page shows without JavaScript, so the site reads the same with JavaScript off or with reduced motion turned on.

## A note on the numbers

The margin chart shows multiples only, never amounts. Each bar is a month's margin divided by the region's average month from Oct 2025 to Apr 2026, before I joined. The models on the project pages are simplified versions written for this site. They use made-up numbers, and each page says so. The dissertation model only shows how a difference-in-differences comparison works. It has no study data and no results. The real figures on the site are the margin multiples, the purchase order numbers, the projected savings of the packing prototype and the printing simulation result, and all of them come from the actual projects.

## Share image

`src/assets/img/og.png` is the 1200 by 630 preview shown when the site is shared. It was rendered from the hero chart with headless Chrome.

## Fonts

Source Serif 4 and Source Sans 3 by Adobe, under the SIL Open Font License. The license files are in `src/assets/fonts/`.
