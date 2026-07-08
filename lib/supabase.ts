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
        body: JSON.stringify([payload]) // Supabase REST API expects records wrapped inside an array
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
  }
};