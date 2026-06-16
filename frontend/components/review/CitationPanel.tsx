// frontend/src/components/review/CitationPanel.tsx
"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

interface Citation {
  source: string;
  text: string;
  relevanceScore?: number;
}

export default function CitationPanel({ citations = [] }: { citations: Citation[] }) {
  const safeCitations = Array.isArray(citations) ? citations : [];

  if (safeCitations.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", color: "#525252" }}>
        <BookOpen size={18} style={{ color: "#22c55e" }} />
        <p style={{ fontSize: "13px", fontWeight: 600, margin: "10px 0 0 0", color: "#22c55e" }}>No Vector Citations Mapping</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {safeCitations.map((cite, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            backgroundColor: "rgba(255,255,255,0.01)",
            border: "1px solid rgba(255,255,255,0.04)",
            borderRadius: "12px",
            padding: "16px",
            textAlign: "left"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#22c55e" }}>
              <BookOpen size={12} />
              <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: "monospace" }}>{cite.source || cite.source}</span>
            </div>
            <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#22c55e", fontWeight: 600 }}>
              MATCH: {cite.relevanceScore || 85}%
            </span>
          </div>
          <pre style={{
            margin: 0,
            whiteSpace: "pre-wrap",
            fontFamily: "monospace",
            fontSize: "11px",
            color: "#737373",
            backgroundColor: "rgba(0,0,0,0.2)",
            padding: "12px",
            borderRadius: "8px",
            lineHeight: 1.6
          }}>
            {cite.text}
          </pre>
        </motion.div>
      ))}
    </div>
  );
}
