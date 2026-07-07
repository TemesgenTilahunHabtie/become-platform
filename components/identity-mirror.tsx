import React from 'react';
import { InterceptRow } from '@/types';

interface IdentityMirrorProps {
  intercepts: InterceptRow[];
}

export default function IdentityMirror({ intercepts }: IdentityMirrorProps) {
  const absoluteIdentities = Array.from(
    new Set(intercepts?.map(i => i.ai_payload?.target_identity).filter(Boolean))
  );

  return (
    <section style={{ border: "1px solid #111", padding: "30px", backgroundColor: "#fff" }}>
      <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", margin: "0 0 16px 0" }}>
        Identity Mirror
      </h2>
      <p style={{ fontSize: "14px", color: "#666", margin: "0 0 8px 0" }}>
        You are trying to become:
      </p>
      <div style={{ fontSize: "24px", fontWeight: 400, color: "#111", marginBottom: "24px" }}>
        {absoluteIdentities.join(', ') || "No active identity mapping defined."}
      </div>

      {/* Curation Evidence Ledger */}
      <div>
        <p style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", color: "#999", margin: "0 0 8px 0" }}>
          Intercepted Evidence Artifacts ({intercepts.length})
        </p>

        {intercepts.length === 0 ? (
          <p style={{ fontSize: "13px", color: "#666", fontStyle: "italic", margin: 0 }}>
            No incoming consumption payloads logged.
          </p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {intercepts.map((item) => (
              <li 
                key={item.id} 
                style={{ 
                  fontSize: "13px", 
                  padding: "12px 0", 
                  borderBottom: "1px solid #eee", 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center" 
                }}
              >
                <span style={{ color: "#111", fontWeight: 500 }}>
                  {item.ai_payload?.target_identity || "Uncategorized Projection"}
                </span>
                {item.source_url && (
                  <a 
                    href={item.source_url} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ color: "#666", textDecoration: "underline" }}
                  >
                    View Evidence
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}