import { InterceptRepository, AIAnalysisService } from '@/types/intercept';
import { activeInterceptRepository } from '@/lib/repositories/MemoryInterceptRepository';
import { aiAnalysisService } from '@/services/aiAnalysis'; // Points directly to your corrected file!
import { logger } from '@/lib/logging/Logger';

class InfrastructureRegistry {
  public getRepository(): InterceptRepository {
    return activeInterceptRepository;
  }

  public getAIService(): AIAnalysisService {
    return aiAnalysisService; // Returns the updated service instance smoothly
  }
}

export const infrastructureRegistry = new InfrastructureRegistry();