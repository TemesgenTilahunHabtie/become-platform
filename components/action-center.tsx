'use client';

import React, { useState, useEffect } from 'react';
import { ActionNode, EngineConfidence } from '@/types';

interface ActionCenterProps {
  activeAction: ActionNode | null;
  confidence: EngineConfidence;
  onResolveAction: (id: string, status: 'completed' | 'deferred', reason?: string) => void;
}

export default function ActionCenter({ activeAction, confidence, onResolveAction }: ActionCenterProps) {
  const [isDeferring, setIsDeferring] = useState(false);
  const [deferralReason, setDeferralReason] = useState('');
  const [timeLeft, setTimeLeft] = useState('');

  // Calculate remaining time for the 24-hour decay window
  useEffect(() => {
    if (!activeAction || activeAction.status !== 'pending') return;

    const timer = setInterval(() => {
      const difference = new Date(activeAction.expires_at).getTime() - new Date().getTime();
      
      if (difference <= 0) {
        setTimeLeft('Expired');
        clearInterval(timer);
      } else {
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [activeAction]);

  // Progressive Intelligence message generation
  const getIntelligenceBanner = () => {
    switch (confidence.current_tier) {
      case 'hypothesis':
        return `💡 Progressive Intelligence (Day ${confidence.days_active}): "I have an initial action hypothesis based on your latest capture."`;
      case 'pattern':
        return `🔍 Progressive Intelligence (Day ${confidence.days_active}): "I see recurring behavior patterns. Tailoring action complexity down."`;
      case 'tendency':
        return `📊 Progressive Intelligence (Day ${confidence.days_active}): "I understand your behavioral tendencies. Adjusting task weights."`;
      case 'predictive':
        return `⚡ Progressive Intelligence (Day ${confidence.days_active}): "Predictive model fully synchronized with your avoidance habits."`;
    }
  };

  if (!activeAction) {
    return (
      <section style={{ border: "1px solid #111", padding: "40px", backgroundColor: "#fff" }}>
        <p style={{ fontSize: "14px", color: "#666", fontStyle: "italic", margin: 0 }}>
          No active actions assigned. Intercept fresh evidence to generate your next focus node.
        </p>
      </section>
    );
  }

  return (
    <section style={{ border: "1px solid #111", padding: "40px", backgroundColor: "#fff", position: 'relative' }}>
      {/* Question Header */}
      <h2 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#999", margin: "0 0 24px 0" }}>
        Action Center &rarr; What should I do next?
      </h2>

      {/* Progressive Intelligence Status Inline */}
      <div style={{ fontSize: "12px", color: "#666", fontFamily: "monospace", backgroundColor: "#f5f5f5", padding: "12px 16px", marginBottom: "32px", borderLeft: "2px solid #111" }}>
        {getIntelligenceBanner()}
      </div>

      {/* The One True Action Display */}
      <div style={{ marginBottom: "40px" }}>
        <div style={{ fontSize: "32px", fontWeight: 400, color: "#111", lineHeight: "1.3", marginBottom: "16px" }}>
          {activeAction.description}
        </div>
        <div style={{ fontSize: "14px", color: "#666" }}>
          Time Remaining: <span style={{ fontFamily: "monospace", fontWeight: 600, color: "#111" }}>{timeLeft}</span>
        </div>
      </div>

      {/* Control Actions Form */}
      {!isDeferring ? (
        <div style={{ display: "flex", gap: "16px" }}>
          <button 
            onClick={() => onResolveAction(activeAction.id, 'completed')}
            style={{ backgroundColor: "#111", color: "#fff", border: "none", padding: "16px 32px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          >
            I have executed this
          </button>
          <button 
            onClick={() => setIsDeferring(true)}
            style={{ backgroundColor: "transparent", color: "#111", border: "1px solid #111", padding: "16px 32px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          >
            Log Deferral
          </button>
        </div>
      ) : (
        <div style={{ borderTop: "1px solid #eee", paddingTop: "24px" }}>
          <label style={{ display: "block", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", marginBottom: "8px" }}>
            Why are you avoiding this action right now?
          </label>
          <input 
            type="text" 
            value={deferralReason}
            onChange={(e) => setDeferralReason(e.target.value)}
            placeholder="Provide your rationale..."
            style={{ width: "100%", padding: "12px", border: "1px solid #111", marginBottom: "16px", fontSize: "14px", outline: "none" }}
          />
          <div style={{ display: "flex", gap: "12px" }}>
            <button 
              onClick={() => {
                if (!deferralReason.trim()) return;
                onResolveAction(activeAction.id, 'deferred', deferralReason);
                setIsDeferring(false);
              }}
              style={{ backgroundColor: "#111", color: "#fff", border: "none", padding: "12px 24px", fontSize: "13px", cursor: "pointer" }}
            >
              Confirm Deferral
            </button>
            <button 
              onClick={() => setIsDeferring(false)}
              style={{ backgroundColor: "transparent", color: "#666", border: "none", padding: "12px 24px", fontSize: "13px", cursor: "pointer" }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}