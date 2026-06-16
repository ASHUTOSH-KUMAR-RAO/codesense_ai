
// frontend/src/components/review/BugsTab.tsx
"use client";

import { motion } from "framer-motion";
import { Bug, AlertCircle } from "lucide-react";

interface BugIssue {
  message: string;
  line: number;
  suggestion: string;
}

interface BugsTabProps {
  bugs: BugIssue[];
}

export default function BugsTab({ bugs = [] }: BugsTabProps) {
  if (bugs.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", gap: "10px", color: "#525252" }}>
        <Bug size={18} style={{ color: "#22c55e" }} />
        <p style={{ fontSize: "13px", fontWeight: 600, margin: 0, color: "#22c55e" }}>Zero logic defects tracked.</p>
        <p style={{ fontSize: "11px", margin: 0, color: "#404040" }}>AST validator tree reported 100% stable routing parameters.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {bugs.map((bug, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.04 }}
          style={{
            backgroundColor: "rgba(14, 14, 14, 0.4)",
            border: "1px solid rgba(255, 255, 255, 0.03)",
            borderRadius: "12px",
            padding: "14px 16px",
            textAlign: "left",
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <AlertCircle size={13} style={{ color: "#ef4444" }} />
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff" }}>{bug.message}</span>
            </div>
            <span style={{ fontSize: "10px", fontFamily: "monospace", padding: "2px 6px", backgroundColor: "rgba(239,68,68,0.08)", color: "#ef4444", borderRadius: "4px", fontWeight: 700 }}>
              LINE_{bug.line}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: "11.5px", color: "#737373", lineHeight: 1.5, paddingLeft: "21px" }}>
            <span style={{ color: "#a3a3a3", fontWeight: 600 }}>Fix Suggestion:</span> {bug.suggestion}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
