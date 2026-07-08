/**
 * PURPOSE: Extended Domain Contract Layout Manifest
 * ARCHITECTURE LAYER: Enterprise Business Domain Layer
 * RESPONSIBILITIES: Establishes rich types and object contracts for Sprint 3 Tracking Engines.
 * INPUTS: Plain Structural Contracts
 * OUTPUTS: Typed Domain Entities
 * DEPENDENCIES: None
 * WHY THIS EXISTS: Enforces strict type compliance and removes anonymous JSON object handling.
 */

export class ActionItem {
  constructor(
    public readonly description: string,
    public readonly resolutionTarget: string
  ) {}
}

export class IdentityProfile {
  constructor(
    public readonly targetIdentity: string,
    public readonly underlyingMotivation: string,
    public readonly subconsciousFriction: string
  ) {}
}

export class AIAnalysis {
  constructor(
    public readonly profile: IdentityProfile,
    public readonly gap: string,
    public readonly microAction: ActionItem,
    public readonly uncomfortableQuestion: string
  ) {}
}

export interface Intercept {
  id: string;
  sourceUrl: string;
  rawReflection: string;
  actionCompleted: boolean;
  createdAt: string;
  // Add these lines here:
  deferredCount?: number;
  lastDeferredAt?: string;
  completedAt?: string;
  aiAnalysis?: { 
    target_identity: string;
    gap: string;
    micro_action: string;
    completed: boolean;
  };
}

/**
 * SPRINT 3 NEW METRIC TRACKING MODEL ENVELOPS
 */
export class BehaviorScore {
  constructor(
    public readonly alignmentPercentage: number, // 0 to 100
    public readonly stabilityIndex: string       // e.g., "STABLE", "FLUCTUATING"
  ) {}
}

export class DriftScore {
  constructor(
    public readonly driftFactor: number,         // 0.0 to 1.0 divergence scale
    public readonly primaryDivergenceVector: string
  ) {}
}

export class FrictionScore {
  constructor(
    public readonly frictionLevel: 'LOW' | 'MEDIUM' | 'HIGH',
    public readonly primaryBlocker: string
  ) {}
}

/**
 * THE REFINED AGGREGATE ROOT VIEW MODEL FOR THE DASHBOARD
 */
export class BehaviorSnapshot {
  constructor(
    public readonly totalInterceptsProcessed: number,
    public readonly behaviorMetrics: BehaviorScore,
    public readonly driftMetrics: DriftScore,
    public readonly frictionMetrics: FrictionScore,
    public readonly latestIdentityAnalysis: AIAnalysis | null
  ) {}
}

/**
 * REPOSITORY PORT BOUNDARY CONTRACT
 */
export interface InterceptRepository {
  save(record: Omit<Intercept, 'id' | 'createdAt'>): Promise<Intercept>;
  findAll(): Promise<Intercept[]>;
  findById(id: string): Promise<Intercept | null>;
}

/**
 * AI CORE ENGINE SERVICE INTERFACE CONTRACT
 */
export interface AIAnalysisService {
  analyzeReflection(rawReflection: string): Promise<AIAnalysis>;
}