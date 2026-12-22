import { EVENT_CONFIG } from "@/config/event";
import type { IRegistrationService } from "@/services/interfaces";
import type { ApiResponse, RegistrationDraft } from "@/types/domain";
import type { RegistrationStatus } from "@/types/event";

/**
 * Frontend-only registration service mock.
 * Implements `IRegistrationService` so Supabase/backend APIs can drop in later
 * without changing UI components. Never persists real data or generates
 * fake official confirmation IDs.
 */
export const mockRegistrationService: IRegistrationService = {
  async getRegistrationStatus(): Promise<ApiResponse<RegistrationStatus>> {
    return {
      data: EVENT_CONFIG.registrationStatus,
      isDemoData: true,
      source: "local-mock",
    };
  },

  async validateDraft(
    draft: RegistrationDraft
  ): Promise<ApiResponse<{ valid: boolean; errors: string[] }>> {
    const errors: string[] = [];
    if (!draft.account.fullName.trim()) errors.push("Account full name is required.");
    if (!draft.team.teamName.trim()) errors.push("Team name is required.");
    if (!draft.leader.email.trim()) errors.push("Team leader email is required.");
    return {
      data: { valid: errors.length === 0, errors },
      isDemoData: true,
      source: "local-mock",
    };
  },

  async previewSubmission(
    draft: RegistrationDraft
  ): Promise<ApiResponse<{ previewId: string; receivedAt: string }>> {
    void draft;
    return {
      data: {
        previewId: "LOCAL-DEMO-PREVIEW-NOT-SUBMITTED",
        receivedAt: new Date().toISOString(),
      },
      isDemoData: true,
      source: "local-mock",
      message: "Demo application completed. No actual registration has been submitted.",
    };
  },
};
