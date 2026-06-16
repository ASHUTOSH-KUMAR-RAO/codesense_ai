
// frontend/src/components/review/QualityScore.tsx
"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Activity, CheckCircle } from "lucide-react";

interface QualityScoreProps {
  score: number;
  grade: string;
  issueCount: number;
}

export default function QualityScore({ score = 100, grade = "A", issueCount = 0 }: QualityScoreProps) {
  const getGradeTheme = (g: string) => {
    if (g === "A") return { color: "#22c55e", bg: "rgba(34, 197, 94, 0.06)", border: "rgba(34, 197, 94, 0.15)" };
    if (g === "B") return { color: "#3b82f6", bg: "rgba(59, 130, 246, 0.06)", border: "rgba(59, 130, 246, 0.15)" };
    if (g === "C") return { color: "#f59e0b", bg: "rgba(245, 158, 11, 0.06)", border: "rgba(245, 158, 11, 0.15)" };
    return { color: "#ef4444", bg: "rgba(239, 68, 68, 0.06)", border: "rgba(239, 68, 68, 0.15)" };
  };

  const theme = getGradeTheme(grade);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 20px",
        backgroundColor: "rgba(10, 10, 10, 0.4)",
        border: "1px solid rgba(255, 255, 255, 0.03)",
        borderRadius: "16px",
        boxSizing: "border-box",
        width: "100%"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* Dynamic Glowing Grade Letter Hex */}
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "10px",
            backgroundColor: theme.bg,
            border: `1px solid ${theme.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            fontWeight: 900,
            color: theme.color,
            fontFamily: "monospace",
            boxShadow: `0 0 15px ${theme.color}05`
          }}
        >
          {grade}
        </motion.div>

        <div style={{ textAlign: "left" }}>
          <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#ffffff" }}>
            Quality Score: {score}/100
          </p>
          <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#525252", fontFamily: "monospace", fontWeight: 600 }}>
            STATUS_CODE: {issueCount > 0 ? "INTEGRITY_COMPROMISED" : "OPTIMAL_SAFETY"}
          </p>
        </div>
      </div>

      {/* Flag Trace Meta Badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 600, color: issueCount > 0 ? "#f97316" : "#22c55e", backgroundColor: issueCount > 0 ? "rgba(249,115,22,0.05)" : "rgba(34,197,94,0.05)", padding: "4px 10px", borderRadius: "8px", border: issueCount > 0 ? "1px solid rgba(249,115,22,0.1)" : "1px solid rgba(34,197,94,0.1)" }}>
        {issueCount > 0 ? <ShieldAlert size={12} /> : <CheckCircle size={12} />}
        <span>{issueCount} Pipeline Warnings</span>
      </div>
    </div>
  );
}
