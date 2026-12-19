// The pages the preview shows, rendered from the site's own components.
import { render } from "react";
import Landing from "../../components/Landing";
import Privacy from "../../app/privacy/page";
import Terms from "../../app/terms/page";
import { metadata } from "../../app/layout";
import { listTenants } from "../../lib/tenants";

const tenants = await listTenants();

export const pages = [
  { path: "/", file: "index.html", name: "Home", title: metadata.title, html: render(<Landing />) },
  ...tenants.map((t) => ({
    path: `/t/${t.slug}`, file: `t-${t.slug}.html`, name: t.name, title: `AnuLM × ${t.name}`, html: render(<Landing tenant={t} />),
  })),
  { path: "/privacy", file: "privacy.html", name: "Privacy", title: "Privacy policy · AnuLM", html: render(<Privacy />) },
  { path: "/terms", file: "terms.html", name: "Terms", title: "Terms of use · AnuLM", html: render(<Terms />) },
];
