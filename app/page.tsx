"use client";

import React, { useState } from "react";
import IdentityMirror from "@/components/identity-mirror";
import ActionCenter from "@/components/action-center";
import { InterceptRow, ActionNode, EngineConfidence } from "@/types";

// Static baseline evidence logs
const initialIntercepts: InterceptRow[] = [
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

// Single true focal action configuration (expiring exactly 24 hours from now)
const initialAction: ActionNode = {
  id: "act-101",
  intercept_id: "int-001",
  created_at: new Date().toISOString(),
  expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  description: "Open your local code editor and wire up a functional data interface wrapper.",
  status: "pending"
};

// Progressive Intelligence tracking payload
const initialConfidence: EngineConfidence = {
  evidence_count: 2,
  days_active: 1,
  current_tier: "hypothesis",
  confidence_score: 0.25
};

export default function DashboardPage() {
  const [intercepts] = useState<InterceptRow[]>(initialIntercepts);
  const [activeAction, setActiveAction] = useState<ActionNode | null>(initialAction);
  const [confidence] = useState<EngineConfidence>(initialConfidence);

  // Core handler to process user resolution decisions
  const handleResolveAction = (id: string, status: 'completed' | 'deferred', reason?: string) => {
    if (!activeAction) return;
    
    // Simulating clear/update state logic locally for the MVP UI view loop
    console.log(`Action ${id} updated to status: ${status}. Reason: ${reason || "None"}`);
    setActiveAction(null); // Clears the queue instantly to protect attention focus
  };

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
        
        {/* Phase 2: Identity Mirror */}
        <IdentityMirror intercepts={intercepts} />

        {/* Phase 3: Action Center Integration */}
        <ActionCenter 
          activeAction={activeAction} 
          confidence={confidence} 
          onResolveAction={handleResolveAction} 
        />

        {/* Placeholder Shell 3: Behavior Snapshot */}
        <div id="behavior-snapshot-slot" style={{ border: "1px dashed #bbb", padding: "40px", backgroundColor: "#fff", minHeight: "140px" }}>
          <span style={{ fontSize: "11px", color: "#999", fontWeight: 700, textTransform: "uppercase" }}>3. Behavior Snapshot Shell</span>
        </div>
      </main>
    </div>
  );
}