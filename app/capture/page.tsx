"use client";

import React, { useState } from "react";

export default function CapturePage() {
  const [sourceUrl, setSourceUrl] = useState("");
  const [rawNote, setRawNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleCaptureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawNote.trim()) return;

    setIsSaving(true);
    
    // Simulate raw artifact logging response loop for Phase 5
    console.log("Staging raw capture artifact:", { sourceUrl, rawNote });
    
    setTimeout(() => {
      setIsSaving(false);
      setSourceUrl("");
      setRawNote("");
      alert("Evidence safely captured to local memory queue.");
    }, 600);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px" }}>
      {/* Navigation */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #111", paddingBottom: "20px", marginBottom: "40px" }}>
        <span style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>Become</span>
        <div style={{ display: "flex", gap: "24px" }}>
          <a href="/" style={{ fontSize: "13px", color: "#666", textDecoration: "none", cursor: "pointer" }}>Dashboard</a>
          <a href="/capture" style={{ fontSize: "13px", fontWeight: 600, color: "#111", textDecoration: "none", borderBottom: "2px solid #111", paddingBottom: "4px", cursor: "pointer" }}>Capture</a>
        </div>
      </nav>

      {/* Capture Workstation View */}
      <main style={{ border: "1px solid #111", padding: "40px", backgroundColor: "#fff" }}>
        <h2 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#999", margin: "0 0 8px 0" }}>
          Evidence Capture &rarr; Log raw physical activity
        </h2>
        <p style={{ fontSize: "14px", color: "#444", margin: "0 0 32px 0", lineHeight: "1.5" }}>
          Intercepted signals are held as unrefined evidence until evaluated by Progressive Intelligence.
        </p>

        <form onSubmit={handleCaptureSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", marginBottom: "8px", color: "#111" }}>
              Source Link (Optional)
            </label>
            <input 
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://example.com/artifact-link"
              style={{ width: "100%", padding: "12px", border: "1px solid #111", boxSizing: "border-box", fontSize: "14px", outline: "none", fontFamily: "monospace" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", marginBottom: "8px", color: "#111" }}>
              Raw Observational Truth / Notes
            </label>
            <textarea 
              rows={5}
              required
              value={rawNote}
              onChange={(e) => setRawNote(e.target.value)}
              placeholder="What did you actually do? Log the specific action, diversion, or point of friction honestly..."
              style={{ width: "100%", padding: "12px", border: "1px solid #111", boxSizing: "border-box", fontSize: "14px", outline: "none", resize: "vertical", lineHeight: "1.5" }}
            />
          </div>

          <button 
            type="submit"
            disabled={isSaving}
            style={{ 
              alignSelf: "flex-start",
              backgroundColor: isSaving ? "#666" : "#111", 
              color: "#fff", 
              border: "none", 
              padding: "16px 32px", 
              fontSize: "14px", 
              fontWeight: 600, 
              cursor: isSaving ? "not-allowed" : "pointer" 
            }}
          >
            {isSaving ? "Staging to Matrix..." : "Commit Evidence"}
          </button>
        </form>
      </main>
    </div>
  );
}