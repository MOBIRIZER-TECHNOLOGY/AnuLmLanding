import { notFound } from "next/navigation";
import Landing from "../../../components/Landing";
import { getTenant } from "../../../lib/tenants";

// Rendered per request, so a tenant added to data/tenants.json shows up without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const t = await getTenant((await params).tenant);
  return { title: t ? `AnuLM × ${t.name}` : "AnuLM" };
}

export default async function TenantPage({ params }) {
  const t = await getTenant((await params).tenant);
  if (!t) notFound();
  return <Landing tenant={t} />;
}
