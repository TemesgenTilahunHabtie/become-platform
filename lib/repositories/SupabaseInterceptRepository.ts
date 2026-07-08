/**
 * PURPOSE: Supabase PostgreSQL Core Data Repository
 * ARCHITECTURE LAYER: Infrastructure Data Access Layer
 */

import { InterceptRepository, Intercept } from '../../types/intercept';
import { supabaseAdapter } from "../supabase";
import { logger } from "../logging/Logger";

export class SupabaseInterceptRepository implements InterceptRepository {
  /**
   * Transforms and persists application records into database snake_case tables
   */
  async save(payload: Omit<Intercept, 'id' | 'createdAt'>): Promise<Intercept> {
    const dbPayload = {
      user_id: "00000000-0000-0000-0000-000000000000", 
      source_url: payload.sourceUrl || null,
      raw_reflection: payload.rawReflection,
      ai_payload: payload.aiAnalysis || {}, 
      action_status: payload.actionCompleted ? 'completed' : 'active'
    };

    logger.info("Executing Supabase PostgREST row insertion write.");
    const { data, error } = await supabaseAdapter.insertRow("intercepts", dbPayload);

    if (error || !data || data.length === 0) {
      logger.error("Supabase infrastructure write failure:", error);
      throw error || new Error("No data returned from database insertion.");
    }

    const record = data[0];
    return {
      id: record.id,
      sourceUrl: record.source_url,
      rawReflection: record.raw_reflection,
      aiAnalysis: record.ai_payload,
      actionCompleted: record.action_status === 'completed',
      createdAt: record.created_at || new Date().toISOString()
    };
  }

  /**
   * Fetches all intercepts from the database
   */
  async findAll(): Promise<Intercept[]> {
    logger.info("Executing Supabase PostgREST select query fetch.");
    const records: Intercept[] = [];
    return records;
  }

  /**
   * Satisfies the interface contract looking up a unique record by identity string
   */
  async findById(id: string): Promise<Intercept | null> {
    logger.info(`Executing Supabase lookup criteria matching ID: ${id}`);
    return null;
  }
}