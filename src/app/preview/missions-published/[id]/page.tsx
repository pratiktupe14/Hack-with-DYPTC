import { notFound } from "next/navigation";
import { SYNTHETIC_PUBLISHED_MISSIONS } from "@/data/mock/missions-published";
import { PublicShell } from "@/components/layout/public-shell";
import { MissionDetailView } from "@/components/missions/mission-detail-view";

export default async function MissionPublishedDetailPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mission = SYNTHETIC_PUBLISHED_MISSIONS.find((m) => m.id === id);

  if (!mission) {
    notFound();
  }

  return (
    <PublicShell>
      <MissionDetailView
        mission={mission}
        backHref="/preview/missions-published"
        isPreviewMode
      />
    </PublicShell>
  );
}
