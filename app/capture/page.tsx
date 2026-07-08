'use client';

import React, { useState } from 'react';

/**
 * PRESENTATION LAYER: CAPTURE VIEW
 * * Architecture Tier: Presentation Layer (User Interface UI)
 * * Responsibility: Manages user layout inputs, captures raw reflection text fields, 
 * streams sanitized JSON payloads to the internal API route, and displays state feedback.
 */
export default function CapturePage() {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Defensive check before initiating network loopback transit
    if (!content.trim()) {
      setStatusMessage('Domain Violation: Cannot commit an empty reflection.');
      return;
    }

    setIsSubmitting(true);
    setStatusMessage('Transmitting data payload package across local loopback...');

    try {
      // Real domain parameters required by the Become business specifications
      const capturePayload = {
        sourceUrl: typeof window !== 'undefined' ? window.location.href : null,
        rawReflection: content,
      };

      // Target our centralized domain controller endpoint instead of direct cloud database connections
      const response = await fetch('/api/intercepts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(capturePayload),
      });

      setIsSubmitting(false);

      if (!response.ok) {
        const errorJson = await response.json().catch(() => ({ error: 'Transmission exception occurred' }));
        setStatusMessage(`Transmission Error: ${errorJson.error}`);
      } else {
        const successJson = await response.json();
        // Feedback loops now expose production-ready UUID structural components
        setStatusMessage(`Success: ${successJson.message} (Assigned UUID: ${successJson.record.id})`);
        setContent(''); // Clean user interface field upon verified write completion
      }

    } catch (networkError: any) {
      setIsSubmitting(false);
      setStatusMessage(`Runtime Drop Error: ${networkError.message || String(networkError)}`);
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Become Platform</h1>
        <p style={styles.subheading}>Secure Intercept Capture Console</p>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <label htmlFor="reflection-input" style={styles.label}>
            Raw Reflection Data Input:
          </label>
          <textarea
            id="reflection-input"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type your structured raw reflection metadata here..."
            disabled={isSubmitting}
            style={styles.textarea}
            rows={6}
          />
          
          <button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            style={{
              ...styles.button,
              ...(isSubmitting || !content.trim() ? styles.buttonDisabled : {}),
            }}
          >
            {isSubmitting ? 'COMMITTING_DATA...' : 'EXECUTE_COMMIT'}
          </button>
        </form>

        {statusMessage && (
          <div style={styles.telemetryBox}>
            <span style={styles.telemetryTitle}>System Feedback Logs:</span>
            <p style={styles.telemetryText}>{statusMessage}</p>
          </div>
        )}
      </div>
    </main>
  );
}

// Minimalist, baseline UI style definitions for clear scannability
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#0a0a0a',
    fontFamily: 'monospace',
    color: '#00ff00',
    padding: '20px',
  } as React.CSSProperties,
  card: {
    width: '100%',
    maxWidth: '600px',
    backgroundColor: '#141414',
    border: '1px solid #333',
    borderRadius: '4px',
    padding: '30px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
  } as React.CSSProperties,
  heading: {
    fontSize: '24px',
    margin: '0 0 5px 0',
    letterSpacing: '1px',
  } as React.CSSProperties,
  subheading: {
    fontSize: '14px',
    color: '#888',
    margin: '0 0 25px 0',
  } as React.CSSProperties,
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  } as React.CSSProperties,
  label: {
    fontSize: '12px',
    color: '#aaa',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  } as React.CSSProperties,
  textarea: {
    backgroundColor: '#000',
    border: '1px solid #444',
    borderRadius: '2px',
    color: '#00ff00',
    fontFamily: 'monospace',
    padding: '12px',
    fontSize: '14px',
    outline: 'none',
    resize: 'vertical',
  } as React.CSSProperties,
  button: {
    backgroundColor: '#00ff00',
    color: '#000',
    border: 'none',
    borderRadius: '2px',
    padding: '12px',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  } as React.CSSProperties,
  buttonDisabled: {
    backgroundColor: '#224422',
    color: '#666',
    cursor: 'not-allowed',
  } as React.CSSProperties,
  telemetryBox: {
    marginTop: '25px',
    backgroundColor: '#000',
    borderLeft: '3px solid #00ff00',
    padding: '15px',
    borderRadius: '0 2px 2px 0',
  } as React.CSSProperties,
  telemetryTitle: {
    display: 'block',
    fontSize: '11px',
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: '5px',
  } as React.CSSProperties,
  telemetryText: {
    margin: 0,
    fontSize: '13px',
    lineHeight: '1.4',
    wordBreak: 'break-all',
  } as React.CSSProperties,
};