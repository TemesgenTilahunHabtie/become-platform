import { NextResponse } from 'next/server';
import { infrastructureRegistry } from '@/lib/infrastructure/Registry';
import { SupabaseInterceptRepository } from '@/lib/repositories/SupabaseInterceptRepository';
import { logger } from '@/lib/logging/Logger';

// CRITICAL: Forces Next.js to bypass server-side caching layout matrices
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    logger.info("API Route GET /api/dashboard-snapshot invoked");
    const repository = infrastructureRegistry.getRepository();
    const data = await repository.findAll();

    let snapshot;
    if (repository instanceof SupabaseInterceptRepository) {
      snapshot = repository.compileDashboardSnapshot(data);
    } else {
      snapshot = {
        totalInterceptsProcessed: data.length,
        behaviorMetrics: { alignmentPercentage: 0, stabilityIndex: "INITIALIZING" },
        driftMetrics: { driftFactor: 0.0, primaryDivergenceVector: "NONE" },
        frictionMetrics: { frictionLevel: "LOW", primaryBlocker: "NONE" },
        latestIdentityAnalysis: data.length > 0 ? data[0].aiAnalysis : null
      };
    }

    return NextResponse.json({
      success: true,
      snapshot: snapshot
    });
  } catch (error: any) {
    logger.error("API Route /api/dashboard-snapshot execution failure:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}