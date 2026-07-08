/**
 * PURPOSE: Refactored Lean API Route Handler
 * ARCHITECTURE LAYER: Backend Presentation Routing Gateway
 */

import { NextResponse } from 'next/server';
import { infrastructureRegistry } from '@/lib/infrastructure/Registry';
import { interceptValidation } from '@/services/interceptValidation';
import { logger } from '@/lib/logging/Logger';

export async function GET() {
  try {
    logger.info('Received GET request payload index trigger.');
    const repo = infrastructureRegistry.getRepository();
    const dataRecords = await repo.findAll();
    return NextResponse.json({ success: true, intercepts: dataRecords });
  } catch (ex: any) {
    logger.error('Failed to index system logs.', ex);
    return NextResponse.json({ success: false, error: ex.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    logger.info('Received inbound POST transaction request.');
    const jsonBody = await request.json();

    // Border validation gate check
    const { data: sanitizedPayload, error: validationError } = interceptValidation.validateCapture(jsonBody);

    if (!sanitizedPayload) {
      logger.warn('Validation baseline check rejected the data submission package.');
      return NextResponse.json({ success: false, error: validationError }, { status: 400 });
    }

    const aiService = infrastructureRegistry.getAIService();
    const repo = infrastructureRegistry.getRepository();

    // Process our text extraction layer
    const enrichedAnalysis = await aiService.analyzeReflection(sanitizedPayload.rawReflection);
    
    // CRITICAL CORRECTION FIX HERE: Ensure the property key is exactly `aiAnalysis`
    const storedRecord = await repo.save({
      sourceUrl: sanitizedPayload.sourceUrl,
      rawReflection: sanitizedPayload.rawReflection,
      aiAnalysis: enrichedAnalysis, // Must match your interface definition precisely!
      actionCompleted: false
    });

    logger.info(`Successfully stored new tracking node record. Assignment ID: ${storedRecord.id}`);

    return NextResponse.json({
      success: true,
      message: 'Pipeline processing verified. Node registered.',
      record: storedRecord,
    });

  } catch (runtimeEx: any) {
    logger.error('Internal infrastructure boundary crash encountered.', runtimeEx);
    return NextResponse.json({ success: false, error: 'Internal Application Server Fault.' }, { status: 500 });
  }
}