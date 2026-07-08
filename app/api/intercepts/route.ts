export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { interceptService } from '@/services/InterceptService';
import { logger } from '@/lib/logging/Logger';

export async function GET() {
  try {
    logger.info("API Route: GET /api/intercepts invoked");
    const data = await interceptService.getAllIntercepts();
    
    return NextResponse.json({ success: true, intercepts: data || [] });
  } catch (error: any) {
    logger.error("API Route GET Failure:", error);
    return NextResponse.json(
      { success: false, intercepts: [], error: error.message }, 
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    logger.info("API Route: POST /api/intercepts invoked");
    const body = await request.json();
    
    if (!body.sourceUrl || !body.rawReflection) {
      return NextResponse.json({ success: false, error: "Missing required fields." }, { status: 400 });
    }

    const savedRecord = await interceptService.createIntercept(body);
    return NextResponse.json({ success: true, intercept: savedRecord });
  } catch (error: any) {
    logger.error("API Route POST Failure:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}