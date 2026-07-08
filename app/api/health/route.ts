import { NextResponse } from 'next/server';

/**
 * PROGRESSIVE INFRASTRUCTURE HEALTH PROBE - PHASE 2
 * * Purpose: Verifies if the Next.js server runtime can successfully 
 * resolve and connect specifically to the external Supabase cluster.
 */
export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (!supabaseUrl) {
      return NextResponse.json({
        success: false,
        message: 'Configuration Error: NEXT_PUBLIC_SUPABASE_URL is not set in your .env.local file.'
      }, { status: 500 });
    }

    console.log(`>[HEALTH_CHECK] Step 3: Initiating handshake probe to target domain: ${supabaseUrl}`);

    // Ping the baseline REST api endpoint root of your Supabase project instance
    const networkResponse = await fetch(`${supabaseUrl}/rest/v1/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      signal: AbortSignal.timeout(5000), 
    });

    console.log(`>[HEALTH_CHECK] Supabase domain response received. Status Code: ${networkResponse.status}`);

    return NextResponse.json({
      success: true,
      message: 'Next.js Server backend successfully established handshake with Supabase cloud infrastructure.',
      supabaseHttpStatus: networkResponse.status,
    });

  } catch (networkError: any) {
    console.error('>[HEALTH_CHECK] Step 3 Link Failure:', networkError.message || networkError);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Next.js Server backend is blocked from reaching the specific Supabase cluster domain.',
        error: String(networkError),
      },
      { status: 502 }
    );
  }
}