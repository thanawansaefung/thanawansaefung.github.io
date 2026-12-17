# Thanawan Saefung

This is the code for my portfolio site at https://thanawansaefung.github.io

I'm a final-year Industrial Systems Engineering student at NUS with a diploma in Computer Engineering. The site covers six projects from my internships, a hackathon and my coursework. Each project page has a small model you can run, like a two-stage queue you can unblock, a container packing rule and a distribution fitting tool.

## How it's built

Plain HTML, CSS and JavaScript with no framework. All the text lives in `src/content.mjs`. A short Node script, `build.mjs`, turns it into the pages in `docs/`, which GitHub Pages serves.

```
src/content.mjs     all the text on the site
src/templates.mjs   page layouts
src/models.mjs      markup for the interactive models
src/assets/         styles, scripts, fonts and images
docs/               the built site
```

To run it locally you need Node.js 18 or newer. There is nothing to install.

```
node build.mjs --serve
```

Then open http://localhost:4173

## A note on the models

The models are simplified versions written for this site. They use made-up numbers, and each page says so. The real figures on the site are the purchase order numbers and the estimated savings, and both come from the actual projects.

## Fonts

Kanit and Sarabun by Cadson Demak, under the SIL Open Font License. The license files are in `src/assets/fonts/`.
