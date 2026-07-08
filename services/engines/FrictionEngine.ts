/**
 * PURPOSE: Subconscious Obstacle & Friction Analysis Engine
 * ARCHITECTURE LAYER: Core Domain Application Service Layer
 * RESPONSIBILITIES: Audits psychological blockers and actionable stress barriers across data pools.
 * INPUTS: historicalIntercepts: Intercept[]
 * OUTPUTS: FrictionScore Domain Class Instance
 * DEPENDENCIES: '@/types/intercept', '@/lib/logging/Logger'
 * WHY THIS EXISTS: Highlights personal friction points independently without forcing live machine learning lookups.
 */

import { Intercept, FrictionScore } from '@/types/intercept';
import { logger } from '@/lib/logging/Logger';

export const frictionEngine = {
  calculateFriction(history: Intercept[]): FrictionScore {
    logger.trace(`FrictionEngine: Isolating structural behavioral resistance indicators.`);

    if (history.length === 0) {
      return new FrictionScore('LOW', 'CLEAR_OPERATIONAL_RUNWAY');
    }

    // Determine stress patterns based on record traits
    const containsFrictionKeywords = history.some(item => 
      item.rawReflection.toLowerCase().includes('restriction') || 
      item.rawReflection.toLowerCase().includes('block')
    );

    const severityLevel = containsFrictionKeywords ? 'HIGH' : (history.length > 3 ? 'LOW' : 'MEDIUM');
    const coreBlocker = containsFrictionKeywords 
      ? 'LOCAL_ENVIRONMENT_FIREWALL_CONSTRAINTS' 
      : 'INITIAL_ROUTING_INFRASTRUCTURE_BOOTSTRAPPING';

    return new FrictionScore(severityLevel, coreBlocker);
  }
};