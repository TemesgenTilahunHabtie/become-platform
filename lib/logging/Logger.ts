/**
 * PURPOSE: Unified Infrastructure Logging Harness
 * ARCHITECTURE LAYER: Cross-Cutting Concerns / Telemetry Tier
 * RESPONSIBILITIES: Exposes standardized severity channels to streamline runtime telemetry.
 * INPUTS: message: string, contextualData?: any
 * OUTPUTS: High-contrast stdout console streams
 * DEPENDENCIES: None
 * WHY THIS EXISTS: Replaces scattered console.log invocations with a single switchable logging node.
 */

export type LogSeverity = 'INFO' | 'WARN' | 'ERROR' | 'TRACE';

class ApplicationLogger {
  private formatMessage(severity: LogSeverity, message: string): string {
    const timestamp = new Date().toLocaleTimeString();
    return `[${timestamp}] [${severity}] > ${message}`;
  }

  public info(message: string, data?: any): void {
    console.log(`\x1b[32m${this.formatMessage('INFO', message)}\x1b[0m`, data ?? '');
  }

  public warn(message: string, data?: any): void {
    console.log(`\x1b[33m${this.formatMessage('WARN', message)}\x1b[0m`, data ?? '');
  }

  public error(message: string, errorContext?: any): void {
    console.error(`\x1b[31m${this.formatMessage('ERROR', message)}\x1b[0m`, errorContext ?? '');
  }

  public trace(message: string, data?: any): void {
    console.log(`\x1b[34m${this.formatMessage('TRACE', message)}\x1b[0m`, data ?? '');
  }
}

export const logger = new ApplicationLogger();