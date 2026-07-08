/**
 * PURPOSE: Infrastructure Dependency Injection Registry
 * ARCHITECTURE LAYER: Cross-Cutting Orchestration Layer
 */

import { InterceptRepository, AIAnalysisService } from '../../types/intercept';
import { SupabaseInterceptRepository } from '../repositories/SupabaseInterceptRepository';
import { aiAnalysisService } from '../../services/aiAnalysis'; 
import { logger } from '../logging/Logger';

// Explicitly type the instantiated database repository instance to enforce contract matching
const activeSupabaseRepository: InterceptRepository = new SupabaseInterceptRepository();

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