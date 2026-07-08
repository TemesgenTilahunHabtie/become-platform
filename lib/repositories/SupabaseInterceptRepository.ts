import { Intercept } from '@/types/intercept';
import { InterceptRepository } from './types';
import { supabaseAdapter } from '@/lib/supabase'; // Import the adapter

export class SupabaseInterceptRepository implements InterceptRepository {
  async findAll(): Promise<Intercept[]> {
    // Uses your custom adapter method
    const { data, error } = await supabaseAdapter.selectRows('intercepts');
    if (error) throw error;
    return (data || []).map((row: any) => this.mapToIntercept(row));
  }

  async findById(id: string): Promise<Intercept | null> {
    // Note: If your adapter doesn't have findById, we use a filter
    const { data, error } = await supabaseAdapter.selectRows('intercepts');
    if (error) throw error;
    const found = data?.find((r: any) => r.id === id);
    return found ? this.mapToIntercept(found) : null;
  }

  async save(record: any): Promise<Intercept> {
    // Uses your custom adapter method
    const { data, error } = await supabaseAdapter.insertRow('intercepts', record);
    if (error) throw error;
    return this.mapToIntercept(data[0]);
  }

  compileDashboardSnapshot(intercepts: Intercept[]): any {
    return { total: intercepts.length };
  }

  private mapToIntercept(row: any): Intercept {
    return {
      id: row.id,
      sourceUrl: row.source_url,
      rawReflection: row.raw_reflection,
      aiAnalysis: row.ai_payload,
      actionCompleted: row.action_status === 'completed',
      createdAt: row.created_at || new Date().toISOString(),
      deferredCount: row.deferred_count || 0,
      lastDeferredAt: row.last_deferred_at || null,
      completedAt: row.completed_at || null,
    };
  }
}