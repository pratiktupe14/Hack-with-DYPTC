import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { MissionsRevealingSoon } from "@/components/missions/missions-revealing-soon";

export const metadata: Metadata = {
  title: "Problem Statements",
  description:
    "Hack With DYPTC 2027 problem statements are revealing soon. Explore the 10 proposed challenge domains.",
};

/**
 * Public /missions route. Strictly displays the Revealing Soon view and 10
 * locked proposed domain cards until official statements are published.
 */
export default function MissionsPage() {
  return (
    <PublicShell>
      <MissionsRevealingSoon />
    </PublicShell>
  );
}
