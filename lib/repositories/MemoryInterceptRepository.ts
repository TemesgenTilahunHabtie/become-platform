/**
 * PURPOSE: Volatile In-Memory Operations Data Repository
 * ARCHITECTURE LAYER: Infrastructure Storage Tier / Data Access Layer
 * RESPONSIBILITIES: Implements the abstract InterceptRepository boundary contract,
 *                   managing storage, retrievals, and state modifications inside local RAM.
 * INPUTS: Explicitly typed Domain Objects / Entity Interfaces
 * OUTPUTS: Promises containing validated Intercept Domain Entities
 * DEPENDENCIES: '@/types/intercept', '@/lib/logging/Logger', crypto
 * WHY THIS EXISTS: Satisfies the Repository Pattern by acting as an abstract collection,
 *                  bypassing physical database network calls during architectural development.
 */

import { Intercept, InterceptRepository } from '@/types/intercept';
import { logger } from '@/lib/logging/Logger';
import crypto from 'crypto';

class MemoryInterceptRepository implements InterceptRepository {
  // Encapsulated local collection storage array mimicking an isolated database table
  private databaseRecords: Intercept[] = [];

  /**
   * Persists a new tracking record structure into the volatile collection pool
   * @param record An object containing fields required to spin up a new Intercept entity
   */
  public async save(record: Omit<Intercept, 'id' | 'createdAt'>): Promise<Intercept> {
    logger.trace('MemoryRepository: Intercepting write request transaction payload.');

    // Construct a complete database entity matching our core domain definition
    const fullyFormedEntity: Intercept = {
      id: crypto.randomUUID(),
      sourceUrl: record.sourceUrl,
      rawReflection: record.rawReflection,
      aiAnalysis: record.aiAnalysis, // Maps our rich AIAnalysis domain class instances safely
      actionCompleted: record.actionCompleted,
      createdAt: new Date().toISOString()
    };

    this.databaseRecords.push(fullyFormedEntity);
    logger.info(`MemoryRepository: Row committed successfully. Generated Row ID: ${fullyFormedEntity.id}`);
    
    return fullyFormedEntity;
  }

  /**
   * Returns a complete, unmodifiable copy of our structural persistence records array
   */
  public async findAll(): Promise<Intercept[]> {
    logger.trace(`MemoryRepository: Query triggered. Reading data indices (Current Count: ${this.databaseRecords.length}).`);
    
    // Return a shallow copy array slice to prevent external code scopes from manipulating database memory by reference
    return [...this.databaseRecords];
  }

  /**
   * Locates a distinct tracking record matching a unique lookup key
   * @param id The generated cryptographic string index of the record
   */
  public async findById(id: string): Promise<Intercept | null> {
    logger.trace(`MemoryRepository: Processing key lookup query for Record ID: ${id}`);
    
    const matchedRecord = this.databaseRecords.find(item => item.id === id);
    
    if (!matchedRecord) {
      logger.warn(`MemoryRepository: Zero matching index rows found for target ID: ${id}`);
      return null;
    }

    return { ...matchedRecord };
  }
}

// Instantiate and export a single global database instance pool to persist records across api requests
export const activeInterceptRepository = new MemoryInterceptRepository();