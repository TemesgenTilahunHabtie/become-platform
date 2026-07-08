/**
 * DOMAIN VALIDATION SERVICE
 * * Architecture Tier: Domain Utility Layer
 * * Responsibility: Evaluates structural correctness of client ingestion data packages.
 */

export interface ValidatedInterceptPayload {
  sourceUrl: string | null;
  rawReflection: string;
}

export const interceptValidation = {
  /**
   * Evaluates if incoming untrusted request bodies match our structural criteria
   */
  validateCapture(body: any): { data: ValidatedInterceptPayload | null; error: string | null } {
    if (!body || typeof body !== 'object') {
      return { data: null, error: 'Malformed request payload body context.' };
    }

    const { sourceUrl, rawReflection } = body;

    // Strict parameter rule checking matching the Become specification
    if (typeof rawReflection !== 'string' || rawReflection.trim().length === 0) {
      return { data: null, error: 'Domain Violation: rawReflection is required and cannot be empty.' };
    }

    return {
      data: {
        sourceUrl: typeof sourceUrl === 'string' ? sourceUrl.trim() : null,
        rawReflection: rawReflection.trim(),
      },
      error: null,
    };
  }
};