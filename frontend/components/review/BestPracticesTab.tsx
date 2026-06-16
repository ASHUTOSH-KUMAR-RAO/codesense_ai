// frontend/src/components/review/BestPracticesTab.tsx
"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";

interface Practice {
  rule?: string;
  message?: string; // Fallback key
  fix?: string;
  suggestion?: string; // Fallback key
}

interface BestPracticesTabProps {
  practices: Practice[] | null | undefined;
}

export default function BestPracticesTab({ practices = [] }: BestPracticesTabProps) {
  // 🚀 FIX: Array sanity check
  const safePractices = Array.isArray(practices) ? practices : [];

  if (safePractices.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", gap: "10px", color: "#525252" }}>
        <Award size={18} style={{ color: "#10b981" }} />
        <p style={{ fontSize: "13px", fontWeight: 600, margin: 0, color: "#10b981" }}>Architecture is enterprise-grade</p>
        <p style={{ fontSize: "11px", margin: 0, color: "#404040" }}>No decoupled patterns or anti-pattern loops identified.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {safePractices.map((practice, idx) => {
        const ruleText = practice.rule || practice.message || "Standard Quality Guideline";
        const fixText = practice.fix || practice.suggestion || "Refactor according to standard framework idioms.";

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              backgroundColor: "rgba(16, 185, 129, 0.01)",
              border: "1px solid rgba(16, 185, 129, 0.06)",
              borderRadius: "12px",
              padding: "14px 16px",
              textAlign: "left",
              boxSizing: "border-box"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <CheckCircle2 size={13} style={{ color: "#10b981" }} />
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff" }}>{ruleText}</span>
            </div>
            <p style={{ margin: 0, fontSize: "11.5px", color: "#a3a3a3", lineHeight: 1.5, paddingLeft: "21px" }}>
              <span style={{ color: "#10b981", fontWeight: 600 }}>Recommendation: </span>
              {fixText}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
