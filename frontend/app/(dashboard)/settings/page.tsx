
// frontend/src/app/(dashboard)/settings/page.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Sliders, ShieldCheck, Cpu, Key, Check } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const [engineTier, setEngineTier] = useState("langgraph-rag");
  const [autoFix, setAutoFix] = useState(true);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSaveConfig = () => {
    toast.success("Telemetry configurations updated successfully!");
  };

  return (
    <div
      style={{
        padding: isMobile ? "84px 16px 40px 16px" : "40px 48px",
        maxWidth: "1100px",
        margin: "0 auto",
        boxSizing: "border-box",
        textAlign: "left"
      }}
    >
      {/* Settings Title Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: "36px" }}
      >
        <h1 style={{ fontSize: isMobile ? "24px" : "32px", fontWeight: 800, color: "#ffffff", margin: "0 0 6px 0", letterSpacing: "-0.02em" }}>
          Control Panel
        </h1>
        <p style={{ fontSize: "14px", color: "#666666", margin: 0 }}>
          Manage your AI pipeline variables, Clerk encryption credentials, and core analyzer modes.
        </p>
      </motion.div>

      {/* Main Settings Panel Split Layout */}
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: "32px",
          width: "100%",
          boxSizing: "border-box"
        }}
      >
        {/* Left Hand Section Toggles Navigator */}
        <div style={{ width: isMobile ? "100%" : "240px", display: "flex", flexDirection: isMobile ? "row" : "column", gap: "8px", flexShrink: 0, overflowX: isMobile ? "auto" : "visible", paddingBottom: isMobile ? "8px" : "0" }}>
          {[
            { id: "profile", label: "Account Identity", icon: User },
            { id: "engine", label: "Analysis Pipeline", icon: Cpu },
            { id: "security", label: "Security Guardrails", icon: ShieldCheck },
          ].map((sec) => {
            const Icon = sec.icon;
            const isCurrent = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 16px",
                  fontSize: "13px",
                  fontWeight: 600,
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  width: isMobile ? "auto" : "100%",
                  whiteSpace: "nowrap",
                  backgroundColor: isCurrent ? "rgba(34, 197, 94, 0.08)" : "transparent",
                  borderLeft: !isMobile && isCurrent ? "2px solid #22c55e" : "2px solid transparent",
                  color: isCurrent ? "#22c55e" : "#666666",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => { if(!isCurrent) e.currentTarget.style.color = "#ffffff"; }}
                onMouseLeave={(e) => { if(!isCurrent) e.currentTarget.style.color = "#666666"; }}
              >
                <Icon size={14} />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Hand Dynamic Config Panel Content Wrapper */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            flex: 1,
            backgroundColor: "#0a0a0a",
            border: "1px solid rgba(255, 255, 255, 0.06)",
            borderRadius: "24px",
            padding: isMobile ? "20px" : "32px",
            boxSizing: "border-box"
          }}
        >

          {/* SECTION 1: ACCOUNT DETAILS SUB-WINDOW */}
          {activeSection === "profile" && (
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: "0 0 8px 0" }}>Clerk Identity Safeguard</h3>
              <p style={{ fontSize: "13px", color: "#666666", margin: "0 0 24px 0", lineHeight: 1.5 }}>
                Your active core authentication node is fully cryptographically secured via Clerk DevSuite proxy layers.
              </p>

              <div style={{ padding: "24px", backgroundColor: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.03)", borderRadius: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p style={{ fontSize: "12px", color: "#404040", fontWeight: 700, textTransform: "uppercase", margin: "0 0 4px 0", fontFamily: "monospace" }}>Session Provider</p>
                    <p style={{ fontSize: "14px", color: "#ffffff", fontWeight: 600, margin: 0 }}>Clerk Enterprise Session Auth</p>
                  </div>
                  <span style={{ fontSize: "11px", color: "#22c55e", backgroundColor: "rgba(34,197,94,0.1)", padding: "4px 8px", borderRadius: "6px", fontWeight: 700 }}>ACTIVE</span>
                </div>
                <div style={{ width: "100%", height: "1px", backgroundColor: "rgba(255,255,255,0.04)" }} />
                <p style={{ fontSize: "12px", color: "#525252", margin: 0, lineHeight: 1.5 }}>
                  Bhai Ashutosh, yahan tumhari custom Clerk routing parameters connected hain. User information modification is direct with identity tokens securely bound.
                </p>
              </div>
            </div>
          )}

          {/* SECTION 2: AI REVIEWS ENGINE ENGINE PREFERENCES */}
          {activeSection === "engine" && (
            <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: "0 0 4px 0" }}>Analysis Pipeline Metrics</h3>
              <p style={{ fontSize: "13px", color: "#666666", margin: "0 0 24px 0" }}>Adjust engine latency triggers and pipeline LLM parsing priorities.</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Selector Block */}
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "#888888", fontWeight: 600, marginBottom: "8px" }}>Orchestrator Routing Mode</label>
                  <select
                    value={engineTier}
                    onChange={(e) => setEngineTier(e.target.value)}
                    style={{ width: "100%", padding: "12px", backgroundColor: "#121212", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", color: "#ffffff", fontSize: "13px", fontFamily: "monospace" }}
                  >
                    <option value="langgraph-rag">LangGraph Agent Matrix (With Supabase Document RAG)</option>
                    <option value="fast-compile">Raw Static Parsing (Zero-RAG Low Latency Check)</option>
                    <option value="deep-audit">Deep Multi-Pass Context Evaluation (Maximum Tokens Pack)</option>
                  </select>
                </div>

                {/* Inline Toggle Configuration */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", backgroundColor: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.03)", borderRadius: "14px" }}>
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#ffffff", margin: "0 0 4px 0" }}>Automated Inline Code-Fixing</p>
                    <p style={{ fontSize: "11px", color: "#525252", margin: 0 }}>Dynamically synthesize a fixed-patch token tree buffer file alongside reports.</p>
                  </div>
                  <button
                    onClick={() => setAutoFix(!autoFix)}
                    style={{ width: "40px", height: "22px", borderRadius: "20px", border: "none", position: "relative", cursor: "pointer", transition: "background-color 0.2s", backgroundColor: autoFix ? "#22c55e" : "#262626" }}
                  >
                    <div style={{ width: "16px", height: "16px", borderRadius: "50%", backgroundColor: "#ffffff", position: "absolute", top: "3px", transition: "left 0.2s", left: autoFix ? "21px" : "3px" }} />
                  </button>
                </div>

                {/* Submission Action Button */}
                <button
                  onClick={handleSaveConfig}
                  style={{
                    marginTop: "12px",
                    alignSelf: "flex-start",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "12px 24px",
                    backgroundColor: "#22c55e",
                    color: "#000000",
                    border: "none",
                    borderRadius: "12px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "opacity 0.2s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = "0.9"}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
                >
                  <Check size={14} />
                  <span>Update Configs</span>
                </button>
              </div>
            </div>
          )}

          {/* SECTION 3: SECURITY TOKENS AND VULNERABILITIES POLICY */}
          {activeSection === "security" && (
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: "0 0 4px 0" }}>Vulnerability Severity Guardrails</h3>
              <p style={{ fontSize: "13px", color: "#666666", margin: "0 0 24px 0" }}>Establish baseline compliance filters for CodeSense alert systems.</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { title: "Isolate Secrets Leakage", desc: "Flag raw high-entropy strings, hardcoded JWTs, and cloud keys instantly.", status: "Armed" },
                  { title: "AST Dependency Validation", desc: "Scan imported packages parameters against database vulnerability indices.", status: "Armed" },
                  { title: "Strict Compliance Mode", desc: "Reject processing payloads that have breaking type-safety constraints.", status: "Disabled" },
                ].map((rule, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", border: "1px solid rgba(255,255,255,0.03)", borderRadius: "14px", backgroundColor: "rgba(255,255,255,0.01)" }}>
                    <div style={{ textAlign: "left" }}>
                      <p style={{ fontSize: "13px", fontWeight: 600, color: "#ffffff", margin: "0 0 2px 0" }}>{rule.title}</p>
                      <p style={{ fontSize: "11px", color: "#525252", margin: 0, paddingRight: "10px" }}>{rule.desc}</p>
                    </div>
                    <span style={{ fontSize: "10px", fontWeight: 700, fontFamily: "monospace", padding: "2px 6px", borderRadius: "4px", color: rule.status === "Armed" ? "#22c55e" : "#525252", backgroundColor: rule.status === "Armed" ? "rgba(34,197,94,0.05)" : "rgba(255,255,255,0.02)" }}>
                      {rule.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
}
