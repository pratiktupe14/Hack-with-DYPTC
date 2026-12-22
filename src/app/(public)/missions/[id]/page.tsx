import { notFound } from "next/navigation";
import { PROPOSED_DOMAINS } from "@/data/missions";
import { PublicShell } from "@/components/layout/public-shell";
import { MissionUnavailableView } from "@/components/missions/mission-detail-view";

/**
 * Public /missions/[id] route.
 * Never exposes draft, unpublished, or synthetic demo problem statements.
 * Known locked domain slugs show an honest unavailable view; invalid IDs
 * resolve to Next.js notFound().
 */
export default async function MissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const domain = PROPOSED_DOMAINS.find((d) => d.slug === id);

  if (!domain) {
    notFound();
  }

  return (
    <PublicShell>
      <MissionUnavailableView domainName={domain.name} />
    </PublicShell>
  );
}
