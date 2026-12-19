// Writes a static, JS-free copy of the site for a private claude.ai preview.
// Uses Bun to compile the JSX against a tiny React shim, so no npm install is needed.
// Run from the project folder:  bun scripts/preview/build.mjs <outdir> [--single]
// --single writes one self-contained index.html (home page, with privacy and terms opening
// in place via #privacy-policy and #terms-of-use); otherwise one file per page.
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const HERE = import.meta.dir;
const args = process.argv.slice(2);
const SINGLE = args.includes("--single");
const OUT = path.resolve(args.find((a) => !a.startsWith("--")) || "preview-out");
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
const fonts = "https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Mukta:wght@400;600;700&display=swap";
const search = "Landing page for the AnuLM study app, a free offline study app for children in Hindi and English where a tutor called अनु teaches from the child's own book. Marigold and red, Hindi-first, with a phone mock-up of a lesson chat, how it works in three steps, features, privacy, the small on-device model behind it and an open-source section.";
const BAR = "background:#1b1a17;color:#fff;font:14px/1.4 Mukta,sans-serif;padding:8px 16px;display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center";

// In single-file mode the policy pages live in the same file and show when their #id is targeted.
const DOCS = { "/privacy": "privacy-policy", "/terms": "terms-of-use" };
const SINGLE_CSS = ".doc-view{display:none}.doc-view:target{display:block}body:has(.doc-view:target) .home{display:none}";

const target = (url, hash) => {
  if (!SINGLE) {
    const file = pages.find((p) => p.path === url)?.file;
    return file && file + hash;
  }
  if (url === "/") return hash || "#";
  return DOCS[url] && `#${DOCS[url]}`;
};
const fix = (html) =>
  html
    .replace(/<div class="notify">[\s\S]*?<\/div>/g, "")
    .replace(/href="(\/[^"#]*)(#[^"]*)?"/g, (m, url, hash = "") => {
      const to = target(url, hash);
      return to ? `href="${to}"` : m;
    });

const doc = ({ title, bar, body, extraCss = "", withSearch }) => `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
${withSearch ? `<meta name="claude:search" content="${search}">\n` : ""}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fonts}">
<style>${css}${extraCss}</style>
</head>
<body><div style="${BAR}">${bar}</div>${body}</body>
</html>
`;

await mkdir(OUT, { recursive: true });
if (SINGLE) {
  const home = pages[0];
  const docs = pages.filter((p) => DOCS[p.path]).map((p) => `<div id="${DOCS[p.path]}" class="doc-view">${fix(p.html)}</div>`);
  const html = doc({
    title: home.title,
    bar: "<b>Preview · अभी लाइव नहीं</b>",
    body: `<div class="home">${fix(home.html)}</div>${docs.join("")}`,
    extraCss: SINGLE_CSS,
    withSearch: true,
  });
  await writeFile(path.join(OUT, "index.html"), html);
  console.log("index.html", html.length);
} else {
  for (const p of pages) {
    const bar = `<b>Preview · अभी लाइव नहीं</b>${pages
      .map((q) => `<a href="${q.file}" style="color:${q.file === p.file ? "#fff" : "#ffc83d"}">${q.name}</a>`)
      .join("")}`;
    const html = doc({ title: p.title, bar, body: fix(p.html), withSearch: p.file === "index.html" });
    await writeFile(path.join(OUT, p.file), html);
    console.log(p.file, html.length);
  }
}
