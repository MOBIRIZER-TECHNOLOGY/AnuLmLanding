// Just enough of React to turn the site's components into static HTML strings,
// so the preview needs neither Next.js nor an npm install. Hooks do nothing here:
// the preview ships no JavaScript.

export const Fragment = Symbol("Fragment");

export function jsx(type, props) {
  return { type, props: props || {} };
}
export { jsx as jsxs, jsx as jsxDEV, jsx as createElement };

export const useState = (v) => [typeof v === "function" ? v() : v, () => {}];
export const useEffect = () => {};

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const RENAME = { className: "class", htmlFor: "for", crossOrigin: "crossorigin" };
const SKIP = new Set(["children", "key", "ref", "dangerouslySetInnerHTML"]);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const kebab = (k) => (k.startsWith("--") ? k : k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()));

function attrs(props) {
  let out = "";
  for (const [k, v] of Object.entries(props)) {
    if (SKIP.has(k) || v == null || v === false || typeof v === "function") continue;
    const name = RENAME[k] || (/^(stroke|fill|clip)[A-Z]/.test(k) ? kebab(k) : k);
    if (v === true) { out += ` ${name}`; continue; }
    const val = k === "style" && typeof v === "object"
      ? Object.entries(v).map(([p, x]) => `${kebab(p)}:${x}`).join(";")
      : v;
    out += ` ${name}="${esc(val)}"`;
  }
  return out;
}

export function render(node) {
  if (node == null || typeof node === "boolean") return "";
  if (Array.isArray(node)) return node.map(render).join("");
  if (typeof node !== "object") return esc(node);
  const { type, props } = node;
  if (type === Fragment) return render(props.children);
  if (typeof type === "function") return render(type(props));
  const inner = props.dangerouslySetInnerHTML?.__html ?? render(props.children);
  return VOID.has(type) ? `<${type}${attrs(props)}>` : `<${type}${attrs(props)}>${inner}</${type}>`;
}

export default { Fragment, createElement: jsx, useState, useEffect };
