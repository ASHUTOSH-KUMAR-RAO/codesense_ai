
// frontend/src/components/review/StyleTab.tsx
"use client";

import { motion } from "framer-motion";
import { Sparkles, Eye } from "lucide-react";

interface StyleIssue {
  errorType: string;
  line: number;
  details: string;
}

interface StyleTabProps {
  styles: StyleIssue[];
}

export default function StyleTab({ styles = [] }: StyleTabProps) {
  if (styles.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", gap: "10px", color: "#525252" }}>
        <Sparkles size={17} style={{ color: "#8b5cf6" }} />
        <p style={{ fontSize: "13px", fontWeight: 600, margin: 0, color: "#8b5cf6" }}>Codebase styling is pristine</p>
        <p style={{ fontSize: "11px", margin: 0, color: "#404040" }}>100% compliance matching with configured linter schemas.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {styles.map((style, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 6 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            backgroundColor: "rgba(139, 92, 246, 0.01)",
            border: "1px solid rgba(139, 92, 246, 0.06)",
            borderRadius: "12px",
            padding: "14px 16px",
            textAlign: "left",
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Eye size={13} style={{ color: "#8b5cf6" }} />
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff" }}>{style.errorType}</span>
            </div>
            <span style={{ fontSize: "10px", fontFamily: "monospace", padding: "2px 6px", backgroundColor: "rgba(139,92,246,0.08)", color: "#8b5cf6", borderRadius: "4px", fontWeight: 700 }}>
              LINE_{style.line}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: "11.5px", color: "#737373", lineHeight: 1.5, paddingLeft: "21px" }}>
            {style.details}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
