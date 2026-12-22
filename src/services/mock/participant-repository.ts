import type {
  DemoScenarioId,
  ParticipantWorkspaceState,
} from "@/types/participant";
import { createScenarioState } from "@/data/participant-scenarios";

/**
 * Local mock repository isolating future Supabase / REST API calls from
 * Participant Dashboard UI components and Zustand actions.
 */
export interface IParticipantRepository {
  loadScenario(scenario: DemoScenarioId): Promise<ParticipantWorkspaceState>;
  simulateDelay(ms?: number): Promise<void>;
}

export const mockParticipantRepository: IParticipantRepository = {
  async loadScenario(scenario) {
    return createScenarioState(scenario);
  },
  async simulateDelay(ms = 180) {
    await new Promise((resolve) => setTimeout(resolve, ms));
  },
};
