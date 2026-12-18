import { readFile } from "node:fs/promises";
import path from "node:path";

// Tenants are read on every request, so editing data/tenants.json
// (or pointing TENANTS_FILE at another file) adds a tenant without a rebuild.
const FILE = process.env.TENANTS_FILE || path.join(process.cwd(), "data", "tenants.json");
const SLUG = /^[a-z0-9](?:[a-z0-9-]{0,40}[a-z0-9])?$/;
const COLOR = /^#[0-9a-fA-F]{6}$/;
const ALL_SECTIONS = ["numbers", "study", "privacy", "business", "community"];

export async function listTenants() {
  try {
    const raw = JSON.parse(await readFile(/*turbopackIgnore: true*/ FILE, "utf8"));
    return (raw.tenants || []).filter((t) => SLUG.test(t.slug || "")).map(clean);
  } catch {
    return [];
  }
}

export async function getTenant(slug) {
  if (!SLUG.test(slug || "")) return null;
  return (await listTenants()).find((t) => t.slug === slug) || null;
}

function clean(t) {
  return {
    ...t,
    hero: COLOR.test(t.hero) ? t.hero : null,
    accent: COLOR.test(t.accent) ? t.accent : null,
    features: Array.isArray(t.features) ? t.features : [],
    sections: (Array.isArray(t.sections) ? t.sections : ALL_SECTIONS).filter((s) => ALL_SECTIONS.includes(s)),
  };
}
