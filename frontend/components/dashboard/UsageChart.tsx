
// frontend/src/components/dashboard/UsageChart.tsx
"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function UsageChart() {
  const metrics = [
    { type: "Security Flaws (Bandit/Gosec)", ratio: 40, color: "#ef4444" },
    { type: "PEP-8 Styling Violations", ratio: 85, color: "#f59e0b" },
    { type: "AST Semantic Optimization", ratio: 60, color: "#3b82f6" }
  ];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, rgba(14, 14, 14, 0.7) 0%, rgba(10, 10, 10, 0.9) 100%)",
        border: "1px solid rgba(34, 197, 94, 0.15)",
        borderRadius: "24px",
        padding: "32px",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
        width: "100%"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px", textAlign: "left" }}>
        <Zap size={14} style={{ color: "#22c55e", fill: "rgba(34, 197, 94, 0.1)" }} />
        <span style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff" }}>Engine Vulnerability Metrics Tracing</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {metrics.map((metric, idx) => (
          <div key={idx} style={{ textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px", color: "#a3a3a3", fontWeight: 500 }}>
              <span>{metric.type}</span>
              <span style={{ fontFamily: "monospace", color: "#ffffff" }}>{metric.ratio}% cluster load</span>
            </div>
            <div style={{ height: "6px", backgroundColor: "rgba(255,255,255,0.02)", borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.04)" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metric.ratio}%` }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                style={{ height: "100%", backgroundColor: metric.color, borderRadius: "10px" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
