
// frontend/src/components/review/StreamingReview.tsx
"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Terminal, ShieldAlert, Loader2, CheckCircle2, Play } from "lucide-react";

interface StreamingReviewProps {
  streamText: string;
  isStreaming: boolean;
  status: "idle" | "parsing" | "analyzing" | "rag_fetch" | "completed" | "failed";
}

export default function StreamingReview({
  streamText = "",
  isStreaming = false,
  status = "idle"
}: StreamingReviewProps) {
  const consoleEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll console to bottom as text stream grows
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [streamText]);

  // Dynamic Pipeline Steps Status Map
  const pipelineSteps = [
    { key: "parsing", label: "AST_TREE_GENERATION", index: 1 },
    { key: "analyzing", label: "LEXICAL_TOKEN_ENTROPY_CHECK", index: 2 },
    { key: "rag_fetch", label: "VECTOR_DB_SEMANTIC_MAPPING", index: 3 },
    { key: "completed", label: "INTEGRITY_REPORT_COMPILE", index: 4 }
  ];

  const getStepStatus = (stepKey: string) => {
    const statusOrder = ["idle", "parsing", "analyzing", "rag_fetch", "completed"];
    const currentIndex = statusOrder.indexOf(status);
    const stepIndex = statusOrder.indexOf(stepKey);

    if (status === "failed") return { text: "FAILED", color: "#ef4444", icon: ShieldAlert };
    if (currentIndex >= stepIndex && status !== "idle") {
      if (status === stepKey && isStreaming) return { text: "EXECUTING", color: "#3b82f6", icon: Loader2 };
      return { text: "SUCCESS", color: "#22c55e", icon: CheckCircle2 };
    }
    return { text: "PENDING", color: "#262626", icon: Play };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%", height: "100%", boxSizing: "border-box" }}>

      {/* 📡 PART 1: LIVE PIPELINE TELEMETRY PROGRESS TRACKER */}
      <div
        style={{
          padding: "16px 20px",
          backgroundColor: "rgba(10, 10, 10, 0.6)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.03)",
          borderRadius: "16px",
          textAlign: "left"
        }}
      >
        <p style={{ margin: "0 0 14px 0", fontSize: "11px", fontFamily: "monospace", fontWeight: 700, color: "#737373", letterSpacing: "0.05em" }}>
          ORCHESTRATOR_PIPELINE_STATUS
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {pipelineSteps.map((step) => {
            const currentStep = getStepStatus(step.key);
            const StepIcon = currentStep.icon;

            return (
              <div
                key={step.key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 12px",
                  backgroundColor: "rgba(255,255,255,0.005)",
                  border: `1px solid ${currentStep.text === "EXECUTING" ? "rgba(59,130,246,0.15)" : "rgba(255,255,255,0.02)"}`,
                  borderRadius: "8px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <StepIcon
                    size={12}
                    style={{
                      color: currentStep.color,
                      animation: currentStep.text === "EXECUTING" ? "spin 2s linear infinite" : "none"
                    }}
                  />
                  <span style={{ fontSize: "12px", fontFamily: "monospace", fontWeight: 600, color: currentStep.text === "PENDING" ? "#404040" : "#ffffff" }}>
                    {step.label}
                  </span>
                </div>
                <span style={{ fontSize: "10px", fontFamily: "monospace", fontWeight: 700, color: currentStep.color }}>
                  {currentStep.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 🎛️ PART 2: CYBERPUNK TERMINAL LOG BUFFER STREAM */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#050505",
          border: "1px solid rgba(34, 197, 94, 0.15)",
          borderRadius: "16px",
          padding: "20px",
          boxShadow: "inset 0 0 20px rgba(0,0,0,0.9), 0 4px 24px rgba(0,0,0,0.5)",
          display: "flex",
          flexDirection: "column",
          minHeight: "220px",
          maxHeight: "380px",
          boxSizing: "border-box"
        }}
      >
        {/* Terminal Ribbon Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "10px", marginBottom: "14px", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Terminal size={12} style={{ color: "#22c55e" }} />
            <span style={{ fontSize: "11px", fontFamily: "monospace", fontWeight: 700, color: "#22c55e" }}>
              codesense@engine_output:~
            </span>
          </div>
          <div style={{ display: "flex", gap: "5px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#ef4444" }}></span>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#f59e0b" }}></span>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#22c55e" }}></span>
          </div>
        </div>

        {/* Real-time Text Terminal Area */}
        <div style={{ flex: 1, overflowY: "auto", textAlign: "left", paddingRight: "4px" }}>
          {streamText.length === 0 ? (
            <p style={{ margin: 0, fontSize: "12px", fontFamily: "monospace", color: "#404040", fontStyle: "italic" }}>
              {status === "idle" ? "> Awaiting prompt compilation trigger..." : "> Initializing secure sockets connection..."}
            </p>
          ) : (
            <pre
              style={{
                margin: 0,
                fontSize: "12px",
                fontFamily: "monospace",
                color: "#22c55e",
                whiteSpace: "pre-wrap",
                lineHeight: 1.6,
                textShadow: "0 0 4px rgba(34, 197, 94, 0.2)"
              }}
            >
              {streamText}
              {isStreaming && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  style={{ display: "inline-block", width: "6px", height: "13px", backgroundColor: "#22c55e", marginLeft: "4px", verticalAlign: "middle" }}
                />
              )}
            </pre>
          )}
          <div ref={consoleEndRef} />
        </div>
      </div>

      {/* CSS Spin Animation Fallback injection */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

    </div>
  );
}
