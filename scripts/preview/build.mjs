// Writes a static, JS-free copy of the site for a private claude.ai preview.
// Uses Bun to compile the JSX against a tiny React shim, so no npm install is needed.
// Run from the project folder:  bun scripts/preview/build.mjs <outdir>
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const HERE = import.meta.dir;
const OUT = path.resolve(process.argv[2] || "preview-out");
const TMP = path.join(OUT, ".bundle");

const shim = {
  name: "react-shim",
  setup(build) {
    build.onResolve({ filter: /^react(\/jsx(-dev)?-runtime)?$/ }, () => ({ path: path.join(HERE, "react-shim.js") }));
    build.onResolve({ filter: /\.css$/ }, () => ({ path: path.join(HERE, "empty.js") }));
  },
};

const built = await Bun.build({ entrypoints: [path.join(HERE, "pages.jsx")], outdir: TMP, target: "bun", plugins: [shim] });
if (!built.success) {
  console.error(built.logs.join("\n"));
  process.exit(1);
}
const { pages } = await import(built.outputs[0].path);
await rm(TMP, { recursive: true, force: true });

const css = await readFile(path.join(process.cwd(), "app", "globals.css"), "utf8");
const files = Object.fromEntries(pages.map((p) => [p.path, p.file]));
const fonts = "https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Mukta:wght@400;600;700&display=swap";
const search = "Landing page for the AnuLM study app, a free offline study app for children in Hindi and English where a tutor called अनु teaches from the child's own book. Marigold and red, Hindi-first, with a phone mock-up of a lesson chat, how it works in three steps, features, privacy, the small on-device model behind it and an open-source section. Includes sample school, NGO and developer pages.";
const bar = (cur) =>
  `<div style="background:#1b1a17;color:#fff;font:14px/1.4 Mukta,sans-serif;padding:8px 16px;display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center"><b>Preview · अभी लाइव नहीं</b>${pages
    .map((p) => `<a href="${p.file}" style="color:${p.file === cur ? "#fff" : "#ffc83d"}">${p.name}</a>`)
    .join("")}</div>`;

await mkdir(OUT, { recursive: true });
for (const p of pages) {
  const body = p.html
    .replace(/<div class="notify">[\s\S]*?<\/div>/g, "")
    .replace(/href="(\/[^"#]*)(#[^"]*)?"/g, (m, url, hash = "") => (files[url] ? `href="${files[url]}${hash}"` : m));
  const doc = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.title}</title>
${p.file === "index.html" ? `<meta name="claude:search" content="${search}">\n` : ""}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fonts}">
<style>${css}</style>
</head>
<body>${bar(p.file)}${body}</body>
</html>
`;
  await writeFile(path.join(OUT, p.file), doc);
  console.log(p.file, doc.length);
}
