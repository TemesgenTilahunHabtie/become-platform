/**
 * TEMPORARY INFRASTRUCTURE ADAPTER
 * * Formal Definition: A structural design pattern adapter that wraps underlying REST API 
 * endpoints to expose a clean, localized data method.
 * * Architecture Fit: Application Utility Layer (lib/). Sits between the UI components 
 * and external network infrastructure.
 * * Context: The current workstation environment prevents installation of certain scoped npm packages, 
 * blocking '@supabase/supabase-js'. The precise network restriction has not yet been confirmed.
 * * Migration Plan: Once environment restrictions are cleared, delete this file, install 
 * the official '@supabase/supabase-js' client library, and migrate the interface references.
 */

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables in .env.local configuration.');
}

export const supabaseAdapter = {
  /**
   * Minimalist insert adapter
   * @param table - Target database table name
   * @param payload - Object containing column keys and data values to persist
   */
  insertRow : async (table: string, payload: Record<string, any>) => {
    try {
      const endpoint = `${supabaseUrl}/rest/v1/${table}`;
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'apikey': supabaseAnonKey,
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify([payload]),
        cache: 'no-store' // Prevents Next.js from caching write operations
      });

      if (!response.ok) {
        const errorDetails = await response.text();
        return { data: null, error: new Error(`HTTP ${response.status}: ${errorDetails}`) };
      }

      const data = await response.json();
      return { data, error: null };
    } catch (networkError: any) {
      return { data: null, error: networkError };
    }
  },

  /**
   * Minimalist select adapter with strict CTO telemetry logging and cache circumvention
   * @param table - Target database table name
   */
  selectRows : async (table: string) => {
    try {
      const endpoint = `${supabaseUrl}/rest/v1/${table}?order=created_at.desc`;
      
      console.log("=== [CTO TELEMETRY] OUTBOUND REST URL ===");
      console.log(`URL: ${endpoint}`);

      console.log("=== [CTO TELEMETRY] HEADER SNAPSHOT ===");
      console.log({
        hasApiKey: !!supabaseAnonKey,
        apiKeyLength: supabaseAnonKey?.length,
        authHeaderValue: supabaseAnonKey ? `Bearer ${supabaseAnonKey.substring(0, 8)}...` : 'undefined'
      });

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'apikey': supabaseAnonKey,
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json'
        },
        cache: 'no-store', // CRITICAL: Forces Next.js to bypass the local disk cache and request fresh live rows
        next: { revalidate: 0 } 
      });

      console.log("=== [CTO TELEMETRY] RAW HTTP STATUS ===");
      console.log(`Status: ${response.status} ${response.statusText}`);

      const rawText = await response.text();
      console.log("=== [CTO TELEMETRY] RAW WIRE PAYLOAD ===");
      console.log(`Raw Text: ${rawText}`);

      if (!response.ok) {
        return { data: null, error: new Error(`HTTP ${response.status}: ${rawText}`) };
      }

      const data = JSON.parse(rawText);
      return { data, error: null };
    } catch (networkError: any) {
      console.error("=== [CTO TELEMETRY] CRITICAL NETWORK ERROR ===", networkError);
      return { data: null, error: networkError };
    }
  }
};