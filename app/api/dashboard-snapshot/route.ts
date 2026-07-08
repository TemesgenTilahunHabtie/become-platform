/**
 * PURPOSE: Dedicated Dashboard Aggregated Snapshot API Entry Point
 * ARCHITECTURE LAYER: Backend Presentation Routing Gateway
 * RESPONSIBILITIES: Executes HTTP verbs to deliver the fully computed behavioral snapshot package down to the UI client.
 * INPUTS: Next Request Object Context
 * OUTPUTS: NextWebResponse Containing fully computed BehaviorSnapshot objects
 * DEPENDENCIES: '@/services/BehaviorSnapshotService', '@/lib/logging/Logger'
 * WHY THIS EXISTS: Keeps our network endpoints isolated, lean, and simple to test.
 */

import { NextResponse } from 'next/server';
import { behaviorSnapshotService } from '@/services/BehaviorSnapshotService';
import { logger } from '@/lib/logging/Logger';

export async function GET() {
  try {
    logger.info('Received GET request event on /api/dashboard-snapshot handler.');
    
    // Delegate all analytical assembly tasks straight to our standalone application service
    const computedAggregate = await behaviorSnapshotService.generateDashboardSnapshot();
    
    return NextResponse.json({ 
      success: true, 
      snapshot: computedAggregate 
    });
  } catch (error: any) {
    logger.error('Critical crash occurred while processing dashboard-snapshot query.', error);
    return NextResponse.json({ success: false, error: 'Internal Analytical System Fault.' }, { status: 500 });
  }
}