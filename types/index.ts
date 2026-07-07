// --- Evidence Capture Types ---
export interface InterceptRow {
  id: string;
  created_at: string;
  source_url?: string;
  ai_payload?: {
    target_identity?: string;
    uncomfortable_truth?: string;
    friction_type?: string;
  };
}

// --- Action Engine Types ---
export type ActionStatus = 'pending' | 'completed' | 'deferred' | 'expired';

export interface ActionNode {
  id: string;
  intercept_id: string;
  created_at: string;
  expires_at: string;
  description: string;
  status: ActionStatus;
  resolved_at?: string;
  deferral_reason?: string;
}

// --- Progressive Intelligence Types ---
export interface EngineConfidence {
  evidence_count: number;
  days_active: number;
  current_tier: 'hypothesis' | 'pattern' | 'tendency' | 'predictive';
  confidence_score: number;
}