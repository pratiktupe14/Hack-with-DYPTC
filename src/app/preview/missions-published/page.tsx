import { SYNTHETIC_PUBLISHED_MISSIONS } from "@/data/mock/missions-published";
import { PublicShell } from "@/components/layout/public-shell";
import { MissionsPublishedView } from "@/components/missions/missions-published-view";

/**
 * Isolated development preview of the Published Problem Statements interface
 * using clearly marked synthetic demo data.
 */
export default function MissionsPublishedPreviewPage() {
  return (
    <PublicShell>
      <MissionsPublishedView
        missions={SYNTHETIC_PUBLISHED_MISSIONS}
        detailBasePath="/preview/missions-published"
        isPreviewMode
      />
    </PublicShell>
  );
}
