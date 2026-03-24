export interface RawInteraction {
  userId: string;
  topicId: string;
  dwellTimeMs: number;
  skips: number;
  timestamp: number;
}

export interface UserLearningProfile {
  userId: string;
  masteryLevels: Record<string, number>; // e.g. { "react_hooks": 45 }
  currentMood: 'FLOW' | 'STRUGGLING' | 'BORED';
  trustScore: number;
}

export type InterventionType = 'QUIZ' | 'HINT' | 'MINI_GAME' | 'NONE';

export interface AIResponsePayload {
  confidence: number;
  isHallucinationFree: boolean;
  content: string; // The generated JSON/String
  type: InterventionType;
}

export interface OrchestrationResult {
  shouldIntervene: boolean;
  interventionPayload?: AIResponsePayload;
  reason?: string;
  fallbackTriggered: boolean;
}
