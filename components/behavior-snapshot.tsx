'use client';

import React from 'react';
import { ActionNode } from '@/types';

interface BehaviorSnapshotProps {
  history: ActionNode[];
}

export default function BehaviorSnapshot({ history }: BehaviorSnapshotProps) {
  // Helper to color code statuses gracefully without breaking minimalist style constraints
  const getStatusStyle = (status: ActionNode['status']) => {
    switch (status) {
      case 'completed': return { color: '#2e7d32', backgroundColor: '#edf7ed' };
      case 'deferred': return { color: '#b78103', backgroundColor: '#fff8e1' };
      case 'expired': return { color: '#c62828', backgroundColor: '#fdecea' };
      default: return { color: '#666', backgroundColor: '#f5f5f5' };
    }
  };

  return (
    <section style={{ border: "1px solid #111", padding: "40px", backgroundColor: "#fff" }}>
      <h2 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#999", margin: "0 0 24px 0" }}>
        Behavior Snapshot &rarr; What did I actually do?
      </h2>

      {history.length === 0 ? (
        <p style={{ fontSize: "14px", color: "#666", fontStyle: "italic", margin: 0 }}>
          The ledger is empty. Your real-world timeline will populate as actions resolve.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {history.map((item) => {
            const statusStyle = getStatusStyle(item.status);
            return (
              <div 
                key={item.id} 
                style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center", 
                  paddingBottom: "16px", 
                  borderBottom: "1px solid #eee" 
                }}
              >
                <div style={{ maxWidth: "75%" }}>
                  <p style={{ fontSize: "15px", color: "#111", margin: "0 0 4px 0", fontWeight: 400 }}>
                    {item.description}
                  </p>
                  {item.deferral_reason && (
                    <p style={{ fontSize: "13px", color: "#666", fontStyle: "italic", margin: 0 }}>
                      Rationhale: "{item.deferral_reason}"
                    </p>
                  )}
                </div>
                <span 
                  style={{ 
                    fontSize: "11px", 
                    fontWeight: 700, 
                    textTransform: "uppercase", 
                    padding: "4px 8px", 
                    borderRadius: "2px",
                    ...statusStyle
                  }}
                >
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}