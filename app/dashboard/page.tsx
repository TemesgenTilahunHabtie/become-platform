/**
 * PURPOSE: Interactive Operations Dashboard & Multi-Engine Analytics Display
 * ARCHITECTURE LAYER: Presentation View Layer (Client Hydrated Component Tier)
 * RESPONSIBILITIES: Fetches the raw log stream AND computed aggregate snapshot engines,
 * painting high-fidelity behavioral tracking metrics onto the workspace.
 * INPUTS: Client-Side Async Gateway Fetches
 * OUTPUTS: High-Contrast Operational Command Dashboard
 * DEPENDENCIES: react, '@/types/intercept'
 * WHY THIS EXISTS: Unifies our Behavior, Drift, and Friction engine values into a 100% dynamic user view.
 */

'use client';

import { useState, useEffect } from 'react';
import { Intercept, BehaviorSnapshot } from '@/types/intercept';

export default function DashboardPage() {
  const [intercepts, setIntercepts] = useState<Intercept[]>([]);
  const [snapshot, setSnapshot] = useState<BehaviorSnapshot | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [networkError, setNetworkError] = useState<string | null>(null);

  useEffect(() => {
    async function hydrateDashboardWorkspace() {
      try {
        // Execute parallel async stream ingestion
        const [interceptsRes, snapshotRes] = await Promise.all([
          fetch('/api/intercepts'),
          fetch('/api/dashboard-snapshot')
        ]);

        const interceptsData = await interceptsRes.json();
        const snapshotData = await snapshotRes.json();

        if (interceptsData.success && snapshotData.success) {
          setIntercepts(interceptsData.intercepts || []);
          setSnapshot(snapshotData.snapshot);
        } else {
          setNetworkError('Failed to synchronize tracking engine matrices.');
        }
      } catch (err: any) {
        setNetworkError('Connection failure with infrastructure registry endpoints.');
      } finally {
        setIsLoading(false);
      }
    }
    hydrateDashboardWorkspace();
  }, []);

  const latestIdentityAnalysis = snapshot?.latestIdentityAnalysis;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-green-400 p-8 font-mono flex items-center justify-center">
        <p className="animate-pulse">[SYSTEM_SIGNAL] CORE_ENGINES_HYDRATING_STATE_POOL...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-gray-100 p-8 font-mono">
      {/* BRANDING FRAMEWORK HEADER */}
      <header className="border-b border-zinc-800 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-green-500 tracking-tight">BECOME_WORKSPACE</h1>
          <p className="text-xs text-zinc-400 mt-1">Operational Analytics & Identity Alignment Grid</p>
        </div>
        <div className="bg-zinc-900 border border-green-900/40 px-3 py-1.5 rounded text-xs flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-zinc-400">STATE:</span>
            <span className="text-green-400 font-bold">DECOUPLED_ENGINES_ACTIVE</span>
          </div>
          <div className="text-zinc-500 border-l border-zinc-800 pl-4">
            Total Intercepts: <span className="text-white font-bold">{snapshot?.totalInterceptsProcessed || 0}</span>
          </div>
        </div>
      </header>

      {networkError && (
        <div className="bg-red-950/40 border border-red-800 text-red-400 p-4 rounded text-sm mb-6">
          ⚠️ PIPELINE ERROR: {networkError}
        </div>
      )}

      {intercepts.length === 0 ? (
        <div className="border border-dashed border-zinc-800 rounded-lg p-12 text-center max-w-2xl mx-auto my-12">
          <p className="text-zinc-400 text-sm">
            🔳 Core registry data is currently blank. Submit observations via <code className="text-green-400 bg-zinc-900 px-1 py-0.5 rounded">/capture</code> to light up tracking panels.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* TRACKING MODULES TELEMETRY GRID PANEL (Sprint 3 Engines Output) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. BEHAVIOR ENGINE CARD */}
            <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg shadow-md flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-zinc-400">Behavior Engine</h3>
                  <span className="text-[10px] bg-green-950 text-green-400 px-1.5 py-0.5 rounded border border-green-900/50 font-bold">
                    {snapshot?.behaviorMetrics.stabilityIndex}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mb-4">Identity alignment pattern consistency frequency vector.</p>
              </div>
              <div className="mt-2">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-zinc-500 text-xs">Alignment:</span>
                  <span className="text-2xl font-black text-green-400">{snapshot?.behaviorMetrics.alignmentPercentage}%</span>
                </div>
                <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-800">
                  <div 
                    className="bg-green-500 h-full transition-all duration-500" 
                    style={{ width: `${snapshot?.behaviorMetrics.alignmentPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 2. DRIFT ENGINE CARD */}
            <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg shadow-md flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-zinc-400">Drift Engine</h3>
                  <span className="text-[10px] bg-blue-950 text-blue-400 px-1.5 py-0.5 rounded border border-blue-900/50 font-bold">
                    {snapshot?.driftMetrics.primaryDivergenceVector}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mb-4">Divergence offset value between direct intent and behavior logs.</p>
              </div>
              <div className="mt-2">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-zinc-500 text-xs">Drift Factor:</span>
                  <span className="text-2xl font-black text-blue-400">{snapshot?.driftMetrics.driftFactor}</span>
                </div>
                <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-800">
                  <div 
                    className="bg-blue-500 h-full transition-all duration-500" 
                    style={{ width: `${(snapshot?.driftMetrics.driftFactor || 0) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 3. FRICTION ENGINE CARD */}
            <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg shadow-md flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-zinc-400">Friction Engine</h3>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border font-bold ${
                    snapshot?.frictionMetrics.frictionLevel === 'HIGH' 
                      ? 'bg-red-950 text-red-400 border-red-900' 
                      : 'bg-yellow-950 text-yellow-400 border-yellow-900'
                  }`}>
                    {snapshot?.frictionMetrics.frictionLevel}_RESISTANCE
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mb-2">Identified sub-conscious barriers and blocking elements.</p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-900 p-2 rounded text-[11px] text-zinc-300 truncate mt-2">
                <span className="text-zinc-500 font-bold">BLOCKER:</span> {snapshot?.frictionMetrics.primaryBlocker}
              </div>
            </div>

          </section>

          {/* SECONDARY DASHBOARD SPLIT WORKSPACE PANEL */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* COLUMN 1 & 2: THE UPDATED IDENTITY MIRROR */}
            <div className="lg:col-span-2 space-y-6">
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4 border-b border-zinc-800 pb-3">
                  <h2 className="text-lg font-bold text-green-400">⚡ Identity Mirror Strategy Output</h2>
                  <span className="text-xs text-zinc-500">Active Aggregate Context Profile</span>
                </div>
                
                {latestIdentityAnalysis ? (
                  <div className="space-y-5 text-sm">
                    <div>
                      <label className="text-xs uppercase text-zinc-500 font-bold block mb-1">Target Identity Vector</label>
                      <p className="text-gray-200 text-base font-semibold bg-zinc-900/60 p-3 rounded border border-zinc-800/50">
                        {latestIdentityAnalysis.profile.targetIdentity}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs uppercase text-zinc-500 font-bold block mb-1">Underlying Motivation</label>
                        <div className="bg-zinc-900/40 p-3 rounded text-zinc-300 min-h-[80px] leading-relaxed">
                          {latestIdentityAnalysis.profile.underlyingMotivation}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs uppercase text-zinc-500 font-bold block mb-1">Subconscious Friction</label>
                        <div className="bg-zinc-900/40 p-3 rounded text-zinc-300 min-h-[80px] leading-relaxed">
                          {latestIdentityAnalysis.profile.subconsciousFriction}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-zinc-900 pt-4">
                      <label className="text-xs uppercase text-red-400/80 font-bold block mb-1">The Gap Realization</label>
                      <p className="text-zinc-300 italic pl-3 border-l-2 border-red-500/50 leading-relaxed">
                        "{latestIdentityAnalysis.gap}"
                      </p>
                    </div>

                    <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-md flex justify-between items-center gap-4">
                      <div>
                        <label className="text-xs uppercase text-green-400 font-bold block mb-1">Recommended Micro-Action Item</label>
                        <p className="text-green-300 font-medium font-sans">
                          🎯 {latestIdentityAnalysis.microAction.description}
                        </p>
                      </div>
                      <span className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-400 font-bold uppercase shrink-0">
                        TARGET: {latestIdentityAnalysis.microAction.resolutionTarget}
                      </span>
                    </div>

                    <div className="border-t border-dashed border-zinc-800 pt-4 bg-red-950/10 p-3 rounded border border-red-900/20">
                      <label className="text-xs uppercase text-red-400 font-bold block mb-0.5">Uncomfortable Analytical Question</label>
                      <p className="text-red-300 font-medium italic">
                        ❓ "{latestIdentityAnalysis.uncomfortableQuestion}"
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-zinc-500 text-sm italic">Waiting for an active analysis payload allocation segment...</p>
                )}
              </section>

              {/* RAW TIMELINE SOURCE ECHO */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-5 text-xs text-zinc-400">
                <span className="font-bold text-zinc-500 uppercase block mb-1">Latest Intercept Input String Echo:</span>
                <p className="bg-black p-3 rounded text-zinc-300 border border-zinc-900 leading-relaxed max-h-24 overflow-y-auto">
                  {intercepts[intercepts.length - 1]?.rawReflection}
                </p>
              </div>
            </div>

            {/* COLUMN 3: HISTORICAL LOGS REPOSITORY SIDEBAR STREAM */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider pl-1">Historical Stream Ledger</h3>
              <div className="space-y-3 max-h-[580px] overflow-y-auto pr-2">
                {[...intercepts].reverse().map((item) => (
                  <div 
                    key={item.id} 
                    className={`p-4 rounded-lg border text-xs transition-all ${
                      item.id === intercepts[intercepts.length - 1]?.id 
                        ? 'bg-zinc-900 border-green-800 shadow-md shadow-green-950/20' 
                        : 'bg-zinc-950/60 border-zinc-900 hover:border-zinc-800'
                    }`}
                  >
                    <div className="flex justify-between font-bold mb-1.5 text-zinc-400">
                      <span>HASH: {item.id.substring(0, 8)}</span>
                      <span className="text-zinc-500">
                        {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-zinc-300 truncate mb-2">{item.rawReflection}</p>
                    <div className="flex items-center justify-between text-[10px] border-t border-zinc-900 pt-2 mt-1">
                      <span className="text-zinc-500">VIA: {item.sourceUrl ? 'Capture_UI' : 'Direct_API'}</span>
                      <span className="px-1.5 py-0.5 rounded font-bold bg-green-950 text-green-400 border border-green-900/40">
                        AGGREGATED
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}