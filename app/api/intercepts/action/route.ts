export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { interceptService } from '@/services/InterceptService';
import { logger } from '@/lib/logging/Logger';

/**
 * BEHAVIOR ENGINE STATE MUTATOR
 * * Handles: Action Completion and Action Deferral requests
 */
export async function PATCH(request: Request) {
  try {
    const { id, operation } = await request.json();

    if (!id || !operation) {
      return NextResponse.json({ success: false, error: "Missing identity node details." }, { status: 400 });
    }

    logger.info(`API Route PATCH /api/intercepts/action invoked with operation: ${operation}`);

    let result;
    if (operation === 'COMPLETE') {
      result = await interceptService.completeAction(id);
    } else if (operation === 'DEFER') {
      result = await interceptService.deferAction(id);
    } else {
      return NextResponse.json({ success: false, error: "Unsupported system operation." }, { status: 400 });
    }

    return NextResponse.json({ success: true, intercept: result });
  } catch (error: any) {
    logger.error("API Route PATCH Action Failure:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}