// Turns the running Next.js site into static preview files (no JS) for a private artifact.
const BASE = "http://localhost:3123";
const OUT = process.argv[2];
import { writeFile } from "node:fs/promises";
const pages = [
  ["/", "index.html", "Home"],
  ["/t/demo-school", "t-demo-school.html", "School tenant"],
  ["/t/demo-ngo", "t-demo-ngo.html", "NGO tenant"],
  ["/t/demo-company", "t-demo-company.html", "Company tenant"],
  ["/privacy", "privacy.html", "Privacy"],
  ["/terms", "terms.html", "Terms"],
];
const map = Object.fromEntries(pages.map(([p, f]) => [p, f]));
const bar = `<div style="background:#1b1a17;color:#fff;font:14px/1.4 Mukta,sans-serif;padding:8px 16px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center"><b>Preview of the Next.js site</b>${pages.map(([p, f, n]) => `<a href="${f}" style="color:#ffc83d">${n}</a>`).join("")}</div>`;
const cssCache = {};
for (const [p, f] of pages) {
  let html = await (await fetch(BASE + p)).text();
  const links = [...html.matchAll(/<link rel="stylesheet" href="(\/_next\/[^"]+\.css)"[^>]*>/g)];
  for (const [tag, href] of links) {
    cssCache[href] ??= await (await fetch(BASE + href)).text();
    html = html.replace(tag, `<style>${cssCache[href]}</style>`);
  }
  html = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link rel="(?:preload|modulepreload)"[^>]*>/g, "")
    .replace(/<link rel="icon"[^>]*>/g, "")
    .replace(/<div class="notify">[\s\S]*?<\/div>/g, "")
    .replace(/href="(\/[^"#]*)(#[^"]*)?"/g, (m, path, hash = "") => map[path] ? `href="${map[path]}${hash}"` : m)
    .replace(/<body([^>]*)>/, `<body$1>${bar}`);
  if (f === "index.html") {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>AnuLM landing page</title><meta name="claude:search" content="Landing page for AnuLM, a small Hindi-first AI model that runs offline on Android phones. Shows the study app for children, measured model numbers, privacy, a business pilot and an open-source community section. Bilingual Hindi and English, marigold and red notebook style, with sample tenant pages for a school, an NGO and a company.">`);
  }
  await writeFile(`${OUT}/${f}`, html);
  console.log(f, html.length);
}
