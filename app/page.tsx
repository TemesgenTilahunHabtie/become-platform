import React from "react";
import IdentityMirror from "@/components/identity-mirror";
import { InterceptRow } from "@/types";

// Static baseline mockup data to instantly populate the visual layer
const mockIntercepts: InterceptRow[] = [
  {
    id: "int-001",
    created_at: new Date().toISOString(),
    source_url: "https://github.com",
    ai_payload: {
      target_identity: "Senior IT Project Manager & AI Implementer",
      uncomfortable_truth: "Spending too much time reading tech news instead of writing code handles.",
      friction_type: "Analytical Paralysis"
    }
  },
  {
    id: "int-002",
    created_at: new Date().toISOString(),
    source_url: "https://nextjs.org",
    ai_payload: {
      target_identity: "Full-Stack Software Product Engineer",
      uncomfortable_truth: "Polishing style layouts instead of wiring data operations.",
      friction_type: "Complexity Distraction"
    }
  }
];

export default function DashboardPage() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px" }}>
      {/* Platform Universal Navigation */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #111", paddingBottom: "20px", marginBottom: "40px" }}>
        <span style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>Become</span>
        <div style={{ display: "flex", gap: "24px" }}>
          <span style={{ fontSize: "13px", fontWeight: 600, borderBottom: "2px solid #111", cursor: "pointer", paddingBottom: "4px" }}>Dashboard</span>
          <span style={{ fontSize: "13px", color: "#666", cursor: "pointer" }}>Capture</span>
        </div>
      </nav>

      {/* Main Structural Storyboard Stack */}
      <main style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        
        {/* Phase 2 Object: Identity Mirror Component Integration */}
        <IdentityMirror intercepts={mockIntercepts} />

        {/* Placeholder Shell 2: Today's Action */}
        <div id="action-center-slot" style={{ border: "1px dashed #bbb", padding: "40px", backgroundColor: "#fff", minHeight: "160px" }}>
          <span style={{ fontSize: "11px", color: "#999", fontWeight: 700, textTransform: "uppercase" }}>2. Action Center Shell</span>
        </div>

        {/* Placeholder Shell 3: Behavior Snapshot */}
        <div id="behavior-snapshot-slot" style={{ border: "1px dashed #bbb", padding: "40px", backgroundColor: "#fff", minHeight: "140px" }}>
          <span style={{ fontSize: "11px", color: "#999", fontWeight: 700, textTransform: "uppercase" }}>3. Behavior Snapshot Shell</span>
        </div>
      </main>
    </div>
  );
}