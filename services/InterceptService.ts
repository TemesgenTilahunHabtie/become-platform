import { infrastructureRegistry } from '@/lib/infrastructure/Registry';
import { logger } from '@/lib/logging/Logger';

export interface CreateInterceptDTO {
  sourceUrl: string;
  rawReflection: string;
}

export class InterceptService {
  private repository = infrastructureRegistry.getRepository();

  /**
   * Retrieves all intercepts processed and hydrated from the persistence layer
   */
  /**
   * Commits an action completion event to the database with a current timestamp
   * Answers the domain questions: "Did I complete it? When?"
   */
  async completeAction(id: string) {
    logger.info(`InterceptService: Completing action node for ID: ${id}`);
    
    // 1. Fetch current record from repository
    const record = await this.repository.findById(id);
    if (!record) throw new Error(`Intercept node ${id} not found.`);

    // 2. Apply behavior engine state modifications
    const updatedRecord = {
      ...record,
      actionCompleted: true,
      completedAt: new Date().toISOString() // Dynamic runtime tracking
    };

    // 3. Persist back through the repository abstraction layer
    return await this.repository.save(updatedRecord);
  }

  /**
   * Defers an action item by logging an entry and adjusting priorities
   */
  async deferAction(id: string) {
    logger.info(`InterceptService: Deferring action node for ID: ${id}`);
    
    const record = await this.repository.findById(id);
    if (!record) throw new Error(`Intercept node ${id} not found.`);

    const updatedRecord = {
      ...record,
      deferredCount: (record.deferredCount || 0) + 1,
      lastDeferredAt: new Date().toISOString()
    };

    return await this.repository.save(updatedRecord);
  }
  async getAllIntercepts() {
    logger.info("InterceptService: Fetching all intercepts");
    return await this.repository.findAll();
  }

  /**
   * Orchestrates the creation, AI enrichment orchestration, and storage of an intercept
   */
 async createIntercept(dto: CreateInterceptDTO) {
    logger.info(`InterceptService: Processing incoming intercept for URL: ${dto.sourceUrl}`);
    
    const mockAIAnalysis = {
      target_identity: "Evolving Engineer",
      gap: "Bridging infrastructure to interface application layers",
      micro_action: "Wire the live service stream to the frontend layout components.",
      completed: false
    };

    const record = {
      sourceUrl: dto.sourceUrl,
      rawReflection: dto.rawReflection,
      actionCompleted: false,
      aiAnalysis: mockAIAnalysis
    };

    // Cast 'as any' to satisfy strict repository entity type contracts
    return await this.repository.save(record as any);
  }
}

export const interceptService = new InterceptService();