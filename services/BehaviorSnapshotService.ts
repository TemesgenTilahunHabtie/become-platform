/**
 * PURPOSE: Unified Behavioral Aggregate Coordinator Service
 * ARCHITECTURE LAYER: Application Logic Orchestration Service Tier
 * RESPONSIBILITIES: Retrieves collection sets and feeds data down into our tracking engines to build rich BehaviorSnapshots.
 * INPUTS: None
 * OUTPUTS: Promise<BehaviorSnapshot>
 * DEPENDENCIES: '@/types/intercept', '@/lib/infrastructure/Registry', engines
 * WHY THIS EXISTS: Ensures route handlers function as simple data passing gates, decoupling business math from HTTP routing frameworks.
 */

import { BehaviorSnapshot } from '@/types/intercept';
import { infrastructureRegistry } from '@/lib/infrastructure/Registry';
import { behaviorEngine } from './engines/BehaviorEngine';
import { driftEngine } from './engines/DriftEngine';
import { frictionEngine } from './engines/FrictionEngine';
import { logger } from '@/lib/logging/Logger';

export const behaviorSnapshotService = {
  async generateDashboardSnapshot(): Promise<BehaviorSnapshot> {
    logger.info('BehaviorSnapshotService: Packaging a new core tracking evaluation aggregate.');
    
    const repo = infrastructureRegistry.getRepository();
    const records = await repo.findAll();

    // Map through our independent core domain processing sub-engines
    const behaviorMetrics = behaviorEngine.calculateScore(records);
    const driftMetrics = driftEngine.calculateDrift(records);
    const frictionMetrics = frictionEngine.calculateFriction(records);

    // Extract the latest profile record to bind to the current snapshot view template
    const latestIntercept = records.length > 0 ? records[records.length - 1] : null;
    const activeAnalysisProfile = latestIntercept ? latestIntercept.aiAnalysis : null;

    return new BehaviorSnapshot(
      records.length,
      behaviorMetrics,
      driftMetrics,
      frictionMetrics,
      activeAnalysisProfile
    );
  }
};