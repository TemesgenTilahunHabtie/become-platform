'use client';

import React, { useEffect, useState } from 'react';

interface Intercept {
  id: string;
  sourceUrl: string;
  rawReflection: string;
  actionCompleted: boolean;
  createdAt: string;
  completedAt?: string;
  deferredCount?: number;
  aiAnalysis?: {
    target_identity: string;
    gap: string;
    micro_action: string;
    completed: boolean;
  };
}

export default function BehaviorEngineDashboard() {
  const [intercepts, setIntercepts] = useState<Intercept[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Hydrate data directly from the decoupled Service pipeline
  const syncDashboardData = async () => {
    try {
      const response = await fetch('/api/intercepts');
      const payload = await response.json();
      if (!payload.success) throw new Error(payload.error || "Failed data pull.");
      setIntercepts(payload.intercepts);
    } catch (err: any) {
      setError(err.message || "Network handshake dropped.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncDashboardData();
  }, []);

  // Mutate node state via the PATCH routing handler
  const handleAction = async (id: string, operation: 'COMPLETE' | 'DEFER') => {
    try {
      const response = await fetch('/api/intercepts/action', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, operation }),
      });
      const payload = await response.json();
      if (!payload.success) throw new Error(payload.error);
      
      // Re-hydrate UI mapping state instantly
      await syncDashboardData();
    } catch (err: any) {
      alert(`Operation failed: ${err.message}`);
    }
  };

  if (loading) return <div className="p-8 text-center font-mono text-zinc-500">HYDRATING BEHAVIOR MATRIX...</div>;
  if (error) return <div className="p-8 text-center font-mono text-red-500">▲ CRITICAL SYSTEM CONFLICT: {error}</div>;

  // Split data arrays deterministically for our twin layout zones
  const pendingActions = intercepts.filter(i => !i.actionCompleted);
  const completedLedger = intercepts.filter(i => i.actionCompleted);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8 font-sans">
      <header className="max-w-6xl mx-auto mb-12 border-b border-zinc-900 pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Become Environment</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1">Sprints 4 & 5 Status: Live Sync Engaged</p>
        </div>
        <div className="text-right font-mono text-xs text-zinc-400">
          Pending Actions: <span className="text-amber-500 font-bold">{pendingActions.length}</span> | 
          Ledger Total: <span className="text-emerald-500 font-bold">{completedLedger.length}</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-3">
        
        {/* ACTION CENTER PANEL (COLUMNS 1 & 2) */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-semibold tracking-wider uppercase text-zinc-400">⚡ Action Center</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
          </div>

          {pendingActions.length === 0 ? (
            <div className="border border-dashed border-zinc-800 p-8 text-center rounded-xl text-zinc-500 text-sm">
              All clear. No pending behavioral frictions detected.
            </div>
          ) : (
            pendingActions.map((node) => (
              <div key={node.id} className="border border-zinc-900 bg-zinc-900/20 p-6 rounded-xl hover:border-zinc-800 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                    {node.aiAnalysis?.target_identity || "Identity Target"}
                  </span>
                  {node.deferredCount && (
                    <span className="text-[10px] font-mono text-amber-500 bg-amber-950/20 border border-amber-900/30 px-1.5 rounded">
                      Deferred {node.deferredCount}x
                    </span>
                  )}
                </div>

                <div className="bg-emerald-950/5 border border-emerald-900/20 p-4 rounded-lg mb-4">
                  <div className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider font-bold mb-1">Micro-Action Requirement</div>
                  <p className="text-sm text-zinc-200">{node.aiAnalysis?.micro_action || "Pending calculation..."}</p>
                </div>

                <div className="text-xs text-zinc-500 italic mb-4 border-l border-zinc-800 pl-3">
                  Context: "{node.rawReflection}"
                </div>

                <div className="flex justify-end gap-3 pt-2 border-t border-zinc-900/60">
                  <button 
                    onClick={() => handleAction(node.id, 'DEFER')}
                    className="px-3 py-1.5 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 rounded-lg text-xs font-mono transition-all"
                  >
                    DEFER ACTION
                  </button>
                  <button 
                    onClick={() => handleAction(node.id, 'COMPLETE')}
                    className="px-4 py-1.5 bg-emerald-600 text-zinc-950 font-bold hover:bg-emerald-500 rounded-lg text-xs transition-all"
                  >
                    MARK COMPLETE ✓
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        {/* BEHAVIOR LEDGER SIDEBAR (COLUMN 3) */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-semibold tracking-wider uppercase text-zinc-400">📋 Behavior Ledger</span>
          </div>

          <div className="border border-zinc-900 bg-zinc-900/10 p-4 rounded-xl max-h-[70vh] overflow-y-auto space-y-4">
            {completedLedger.length === 0 ? (
              <p className="text-xs text-zinc-600 font-mono text-center py-6">No historical timeline entries logged.</p>
            ) : (
              completedLedger.map((node) => (
                <div key={node.id} className="border border-zinc-900/80 bg-zinc-950/60 p-4 rounded-lg space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                    <span className="text-zinc-400 truncate max-w-[120px]">
                      {node.aiAnalysis?.target_identity}
                    </span>
                    <span className="text-emerald-500 font-bold">COMPLETED</span>
                  </div>
                  <p className="text-xs text-zinc-300 line-clamp-2">
                    {node.aiAnalysis?.micro_action}
                  </p>
                  <div className="text-[9px] font-mono text-zinc-600 border-t border-zinc-900/60 pt-1.5 mt-1">
                    Done: {node.completedAt ? new Date(node.completedAt).toLocaleDateString() : 'N/A'}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

      </main>
    </div>
  );
}