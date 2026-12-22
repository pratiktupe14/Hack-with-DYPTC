import { PROPOSED_DOMAINS } from "@/data/missions";
import type { IMissionService } from "@/services/interfaces";
import type { ApiResponse, MissionDomain, ProblemStatement } from "@/types/domain";

/**
 * Frontend-only public mission service mock.
 * Strictly returns zero published statements while official challenges remain
 * unreleased (`problemStatementsStatus === "revealing_soon"`).
 */
export const mockMissionService: IMissionService = {
  async listDomains(): Promise<ApiResponse<MissionDomain[]>> {
    return {
      data: PROPOSED_DOMAINS.map((d) => ({
        id: d.id,
        slug: d.slug,
        name: d.name,
        shortDescription: d.shortTagline,
        isLocked: true,
        iconKey: d.iconKey,
        expectedDeliverables: [],
      })),
      isDemoData: false,
      source: "local-mock",
    };
  },

  async listProblemStatements(): Promise<ApiResponse<ProblemStatement[]>> {
    return {
      data: [],
      isDemoData: false,
      source: "local-mock",
      message: "Problem statements have not been publicly released yet.",
    };
  },

  async getProblemStatementById(): Promise<ApiResponse<ProblemStatement | null>> {
    return {
      data: null,
      isDemoData: false,
      source: "local-mock",
      message: "No published problem statement exists for this identifier.",
    };
  },
};
