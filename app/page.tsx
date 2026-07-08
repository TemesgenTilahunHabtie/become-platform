"use client";

import React, { useState } from "react";
import IdentityMirror from "@/components/IdentityMirror";
import ActionCenter from "@/components/ActionCenter";
import BehaviorSnapshot from "@/components/BehaviorSnapshot";
import { InterceptRow, ActionNode, EngineConfidence } from "@/types";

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
  }
];

const initialAction: ActionNode = {
  id: "act-101",
  intercept_id: "int-001",
  created_at: new Date().toISOString(),
  expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  description: "Open your local code editor and wire up a functional data interface wrapper.",
  status: "pending"
};

const mockHistory: ActionNode[] = [
  {
    id: "act-099",
    intercept_id: "int-001",
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date().toISOString(),
    description: "Map data models for database infrastructure.",
    status: "completed"
  },
  {
    id: "act-098",
    intercept_id: "int-001",
    created_at: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date().toISOString(),
    description: "Write strict type schema definition guidelines.",
    status: "deferred",
    deferral_reason: "Caught up sorting out syntax error noise inside baseline layouts."
  }
];

const initialConfidence: EngineConfidence = {
  evidence_count: 2,
  days_active: 1,
  current_tier: "hypothesis",
  confidence_score: 0.25
};

export default function DashboardPage() {
  const [intercepts] = useState<InterceptRow[]>(initialIntercepts);
  const [activeAction, setActiveAction] = useState<ActionNode | null>(initialAction);
  const [history, setHistory] = useState<ActionNode[]>(mockHistory);
  const [confidence] = useState<EngineConfidence>(initialConfidence);

  const handleResolveAction = (id: string, status: 'completed' | 'deferred', reason?: string) => {
    if (!activeAction) return;
    const resolvedItem: ActionNode = {
      ...activeAction,
      status,
      deferral_reason: reason,
      resolved_at: new Date().toISOString()
    };
    setHistory([resolvedItem, ...history]);
    setActiveAction(null);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #111", paddingBottom: "20px", marginBottom: "40px" }}>
        <span style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>Become</span>
      </nav>
      <main style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <IdentityMirror intercepts={intercepts} />
        <ActionCenter activeAction={activeAction} confidence={confidence} onResolveAction={handleResolveAction} />
        <BehaviorSnapshot history={history} />
      </main>
    </div>
  );
}