// frontend/src/components/review/PerformanceTab.tsx
"use client";

import { motion } from "framer-motion";
import { Gauge, ZapOff } from "lucide-react";

interface PerfIssue {
  impact: string;
  metric: string;
  suggestion: string;
}

interface PerformanceTabProps {
  metrics: PerfIssue[] | Record<string, any> | null | undefined;
}

export default function PerformanceTab({ metrics }: PerformanceTabProps) {
  // 🚀 FIX: Secure array parsing to handle object or array structures from backend seamlessly
  let safeMetrics: PerfIssue[] = [];

  if (metrics) {
    if (Array.isArray(metrics)) {
      safeMetrics = metrics;
    } else if (typeof metrics === "object") {
      // If backend sends a single object or key-value metrics map, format it into the structure
      // This fallback translates raw keys to match your interface expectations dynamically!
      safeMetrics = Object.entries(metrics).map(([key, value]) => ({
        impact: `Unoptimized property: ${key.replace(/_/g, " ")}`,
        metric: "Telemetry Log",
        suggestion: String(value),
      }));
    }
  }

  // If there are truly no issues tracked, render clean status
  if (safeMetrics.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", gap: "10px", color: "#525252" }}>
        <Gauge size={18} style={{ color: "#3b82f6" }} />
        <p style={{ fontSize: "13px", fontWeight: 600, margin: 0, color: "#3b82f6" }}>Runtime execution is scalable</p>
        <p style={{ fontSize: "11px", margin: 0, color: "#404040" }}>No unoptimized computational complexity paths tracked.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {safeMetrics.map((perf, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            backgroundColor: "rgba(59, 130, 246, 0.01)",
            border: "1px solid rgba(59, 130, 246, 0.06)",
            borderRadius: "12px",
            padding: "14px 16px",
            textAlign: "left",
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <ZapOff size={13} style={{ color: "#3b82f6" }} />
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff" }}>{perf.impact || "Performance Alert"}</span>
            </div>
            <span style={{ fontSize: "10px", fontFamily: "monospace", padding: "2px 6px", backgroundColor: "rgba(59,130,246,0.1)", color: "#3b82f6", borderRadius: "4px", fontWeight: 600 }}>
              {perf.metric || "Optimization"}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: "11.5px", color: "#737373", lineHeight: 1.5, paddingLeft: "21px" }}>
            {perf.suggestion}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
