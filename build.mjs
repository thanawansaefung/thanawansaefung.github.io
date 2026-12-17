// Builds the site from src/ into docs/. No dependencies. Needs Node 18 or newer.
//   node build.mjs           build once
//   node build.mjs --serve   build, then preview at http://localhost:4173

import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const SRC = join(ROOT, "src");
const OUT = join(ROOT, "docs");

const { projects, site } = await import("./src/content.mjs");
const { renderHome, renderProject, render404 } = await import("./src/templates.mjs");

await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, "work"), { recursive: true });
await cp(join(SRC, "assets"), join(OUT, "assets"), { recursive: true });
if (existsSync(join(SRC, "public"))) await cp(join(SRC, "public"), OUT, { recursive: true });

await writeFile(join(OUT, "index.html"), renderHome());
for (const p of projects) await writeFile(join(OUT, "work", `${p.slug}.html`), renderProject(p));
await writeFile(join(OUT, "404.html"), render404());
await writeFile(join(OUT, ".nojekyll"), ""); // tells GitHub Pages to serve the files as they are

if (site.resumeFile && !existsSync(join(SRC, "assets", "files", site.resumeFile))) {
  console.warn(`Warning: resumeFile is set but src/assets/files/${site.resumeFile} does not exist.`);
}
console.log(`Built ${projects.length + 2} pages into docs/`);

if (process.argv.includes("--serve")) {
  const TYPES = {
    ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
    ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
    ".woff2": "font/woff2", ".pdf": "application/pdf", ".txt": "text/plain",
  };
  createServer(async (req, res) => {
    let path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (path.endsWith("/") || path.endsWith("\\")) path += "index.html";
    const file = join(OUT, path);
    try {
      if (!file.startsWith(OUT)) throw new Error("outside");
      const data = await readFile(file);
      res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(await readFile(join(OUT, "404.html")));
    }
  }).listen(4173, () => console.log("Preview at http://localhost:4173  (Ctrl+C to stop)"));
}
