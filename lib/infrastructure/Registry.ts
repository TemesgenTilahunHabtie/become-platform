/**
 * PURPOSE: Infrastructure Dependency Injection Registry
 * ARCHITECTURE LAYER: Cross-Cutting Orchestration Layer
 */

import { InterceptRepository, AIAnalysisService } from '@/types/intercept';
import { SupabaseInterceptRepository } from '@/lib/repositories/SupabaseInterceptRepository';
import { aiAnalysisService } from '@/services/aiAnalysis'; 
import { logger } from '@/lib/logging/Logger';

// Instantiate a single global instance for database coordination
const activeSupabaseRepository = new SupabaseInterceptRepository();

class InfrastructureRegistry {
  public getRepository(): InterceptRepository {
    logger.info("Registry dispatching: Supabase PostgreSQL Active Data Connection.");
    return activeSupabaseRepository;
  }

  public getAIService(): AIAnalysisService {
    return aiAnalysisService; 
  }
}

export const infrastructureRegistry = new InfrastructureRegistry();